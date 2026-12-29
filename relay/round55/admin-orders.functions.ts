import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getCurrentAdmin } from "../auth.server";
import {
  sendOrderDispatchedEmail,
  sendOrderReadyForCollectionEmail,
  sendOrderCancellationEmail,
  sendRefundConfirmationEmail,
} from "../orders.server";
import { createRefund } from "../stripe.server";

async function requireAdmin(): Promise<void> {
  const admin = await getCurrentAdmin();
  if (!admin) throw new Error("Please log in to the admin dashboard to continue.");
}

export interface AdminOrderRow {
  id: number;
  orderNumber: string;
  createdAt: string;
  customerName: string;
  customerEmail: string;
  fulfillmentMethod: "delivery" | "self_collection";
  totalCents: number;
  paymentStatus: string;
  fulfillmentStatus: string;
}

const listOrdersSchema = z.object({
  search: z.string().trim().max(160).optional(),
  paymentStatus: z.string().optional(),
  fulfillmentStatus: z.string().optional(),
  fulfillmentMethod: z.string().optional(),
});

export const listOrdersAdmin = createServerFn({ method: "POST" })
  .validator(listOrdersSchema)
  .handler(async ({ data }): Promise<AdminOrderRow[]> => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) return [];

    const clauses: string[] = [];
    const params: (string | number)[] = [];
    let i = 1;

    if (data.search) {
      clauses.push(
        `(o.order_number LIKE ?${i} OR COALESCE(c.first_name || ' ' || c.last_name, o.guest_name) LIKE ?${i} OR COALESCE(c.email, o.guest_email) LIKE ?${i})`,
      );
      params.push(`%${data.search}%`);
      i++;
    }
    if (data.paymentStatus) {
      clauses.push(`o.payment_status = ?${i}`);
      params.push(data.paymentStatus);
      i++;
    }
    if (data.fulfillmentStatus) {
      clauses.push(`o.fulfillment_status = ?${i}`);
      params.push(data.fulfillmentStatus);
      i++;
    }
    if (data.fulfillmentMethod) {
      clauses.push(`o.fulfillment_method = ?${i}`);
      params.push(data.fulfillmentMethod);
      i++;
    }

    const where = clauses.length > 0 ? `WHERE ${clauses.join(" AND ")}` : "";

    const { results } = await DB.prepare(
      `SELECT o.id as id, o.order_number as orderNumber, o.created_at as createdAt,
              COALESCE(c.first_name || ' ' || c.last_name, o.guest_name) as customerName,
              COALESCE(c.email, o.guest_email) as customerEmail,
              o.fulfillment_method as fulfillmentMethod, o.total_cents as totalCents,
              o.payment_status as paymentStatus, o.fulfillment_status as fulfillmentStatus
       FROM orders o
       LEFT JOIN customers c ON c.id = o.customer_id
       ${where}
       ORDER BY o.created_at DESC
       LIMIT 300`,
    )
      .bind(...params)
      .all<AdminOrderRow>();

    return results;
  });

const updateFulfillmentSchema = z.object({
  orderId: z.number(),
  fulfillmentStatus: z.enum(["processing", "dispatched", "ready_for_collection", "completed", "cancelled"]),
  trackingCarrier: z.string().trim().max(80).optional(),
  trackingNumber: z.string().trim().max(120).optional(),
});

export const updateOrderFulfillment = createServerFn({ method: "POST" })
  .validator(updateFulfillmentSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Order storage is not available right now.");

    const before = await DB.prepare(`SELECT fulfillment_status FROM orders WHERE id = ?1`)
      .bind(data.orderId)
      .first<{ fulfillment_status: string }>();
    if (!before) throw new Error("Order not found.");

    await DB.prepare(
      `UPDATE orders SET fulfillment_status = ?1, tracking_carrier = ?2, tracking_number = ?3, updated_at = datetime('now')
       WHERE id = ?4`,
    )
      .bind(data.fulfillmentStatus, data.trackingCarrier ?? null, data.trackingNumber ?? null, data.orderId)
      .run();

    if (before.fulfillment_status !== data.fulfillmentStatus) {
      try {
        if (data.fulfillmentStatus === "dispatched") await sendOrderDispatchedEmail(DB, data.orderId);
        else if (data.fulfillmentStatus === "ready_for_collection") await sendOrderReadyForCollectionEmail(DB, data.orderId);
        else if (data.fulfillmentStatus === "cancelled") await sendOrderCancellationEmail(DB, data.orderId);
      } catch {
        // Order status is still updated even if the notification email fails to send.
      }
    }

    return { ok: true as const };
  });

export const refundOrder = createServerFn({ method: "POST" })
  .validator(z.object({ orderId: z.number(), amountCents: z.number().int().min(1).optional() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Order storage is not available right now.");

    const order = await DB.prepare(
      `SELECT payment_status as paymentStatus, stripe_payment_intent_id as paymentIntentId, total_cents as totalCents
       FROM orders WHERE id = ?1`,
    )
      .bind(data.orderId)
      .first<{ paymentStatus: string; paymentIntentId: string | null; totalCents: number }>();
    if (!order) throw new Error("Order not found.");
    if (order.paymentStatus !== "paid") throw new Error("Only paid orders can be refunded.");
    if (!order.paymentIntentId) throw new Error("This order has no associated payment to refund.");

    const refundCents = data.amountCents ?? order.totalCents;
    await createRefund({ paymentIntentId: order.paymentIntentId, amountCents: refundCents });

    await DB.prepare(`UPDATE orders SET payment_status = 'refunded', updated_at = datetime('now') WHERE id = ?1`)
      .bind(data.orderId)
      .run();

    try {
      await sendRefundConfirmationEmail(DB, data.orderId, refundCents);
    } catch {
      // Refund already processed even if the notification email fails to send.
    }

    return { ok: true as const };
  });

export const exportOrdersCsv = createServerFn({ method: "GET" }).handler(async (): Promise<{ csv: string }> => {
  await requireAdmin();
  const { DB } = bindings();
  if (!DB) return { csv: "" };

  const { results } = await DB.prepare(
    `SELECT o.order_number as orderNumber, o.created_at as createdAt,
            COALESCE(c.first_name || ' ' || c.last_name, o.guest_name) as customerName,
            COALESCE(c.email, o.guest_email) as customerEmail,
            o.fulfillment_method as fulfillmentMethod, o.subtotal_cents as subtotalCents,
            o.discount_cents as discountCents, o.delivery_fee_cents as deliveryFeeCents,
            o.total_cents as totalCents, o.payment_status as paymentStatus,
            o.fulfillment_status as fulfillmentStatus, o.tracking_number as trackingNumber
     FROM orders o
     LEFT JOIN customers c ON c.id = o.customer_id
     ORDER BY o.created_at DESC`,
  ).all<{
    orderNumber: string;
    createdAt: string;
    customerName: string;
    customerEmail: string;
    fulfillmentMethod: string;
    subtotalCents: number;
    discountCents: number;
    deliveryFeeCents: number;
    totalCents: number;
    paymentStatus: string;
    fulfillmentStatus: string;
    trackingNumber: string | null;
  }>();

  const header = [
    "Order Number",
    "Date",
    "Customer",
    "Email",
    "Fulfillment Method",
    "Subtotal (SGD)",
    "Discount (SGD)",
    "Delivery Fee (SGD)",
    "Total (SGD)",
    "Payment Status",
    "Fulfillment Status",
    "Tracking Number",
  ];
  const escape = (value: string) => `"${value.replace(/"/g, '""')}"`;
  const rows = results.map((o) =>
    [
      o.orderNumber,
      o.createdAt,
      o.customerName,
      o.customerEmail,
      o.fulfillmentMethod,
      (o.subtotalCents / 100).toFixed(2),
      (o.discountCents / 100).toFixed(2),
      (o.deliveryFeeCents / 100).toFixed(2),
      (o.totalCents / 100).toFixed(2),
      o.paymentStatus,
      o.fulfillmentStatus,
      o.trackingNumber ?? "",
    ]
      .map((v) => escape(String(v)))
      .join(","),
  );

  return { csv: [header.map(escape).join(","), ...rows].join("\n") };
});
