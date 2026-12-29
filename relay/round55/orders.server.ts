import type { D1Database } from "@cloudflare/workers-types";

import { sendEmail, emailShell } from "./email.server";

interface OrderEmailRow {
  order_number: string;
  guest_email: string | null;
  customer_id: number | null;
  total_cents: number;
  fulfillment_method: "delivery" | "self_collection";
  collection_outlet: string | null;
  tracking_carrier: string | null;
  tracking_number: string | null;
}

async function resolveOrderEmail(DB: D1Database, orderId: number): Promise<{ email: string; order: OrderEmailRow } | null> {
  const order = await DB.prepare(`SELECT * FROM orders WHERE id = ?1`).bind(orderId).first<OrderEmailRow>();
  if (!order) return null;

  let email = order.guest_email;
  if (!email && order.customer_id) {
    const customer = await DB.prepare(`SELECT email FROM customers WHERE id = ?1`)
      .bind(order.customer_id)
      .first<{ email: string }>();
    email = customer?.email ?? null;
  }
  if (!email) return null;

  return { email, order };
}

export async function sendOrderConfirmationEmail(DB: D1Database, orderId: number) {
  const resolved = await resolveOrderEmail(DB, orderId);
  if (!resolved) return;
  const { email, order } = resolved;

  try {
    await sendEmail({
      to: email,
      subject: `Order confirmed — ${order.order_number}`,
      html: emailShell(
        `<h1 style="font-size:22px;margin:0 0 16px;">Thank you for your order</h1>
         <p style="margin:0 0 16px;">Your order <strong>${order.order_number}</strong> has been confirmed and payment received.</p>
         <p style="margin:0 0 16px;">Order total: <strong>$${(order.total_cents / 100).toFixed(2)}</strong></p>`,
      ),
      text: `Thank you for your order. Your order ${order.order_number} has been confirmed and payment received. Order total: $${(order.total_cents / 100).toFixed(2)}`,
    });
  } catch {
    // Non-fatal: order is still valid even if the email fails to send.
  }
}

export async function sendOrderDispatchedEmail(DB: D1Database, orderId: number) {
  const resolved = await resolveOrderEmail(DB, orderId);
  if (!resolved) return;
  const { email, order } = resolved;

  const trackingLine =
    order.tracking_carrier && order.tracking_number
      ? `<p style="margin:0 0 16px;">Tracking: <strong>${order.tracking_carrier} ${order.tracking_number}</strong></p>`
      : "";

  try {
    await sendEmail({
      to: email,
      subject: `Your order has been dispatched — ${order.order_number}`,
      html: emailShell(
        `<h1 style="font-size:22px;margin:0 0 16px;">Your order is on its way</h1>
         <p style="margin:0 0 16px;">Order <strong>${order.order_number}</strong> has been dispatched for delivery.</p>
         ${trackingLine}`,
      ),
      text: `Order ${order.order_number} has been dispatched for delivery.${
        order.tracking_carrier && order.tracking_number ? ` Tracking: ${order.tracking_carrier} ${order.tracking_number}` : ""
      }`,
    });
  } catch {
    // Non-fatal.
  }
}

export async function sendOrderReadyForCollectionEmail(DB: D1Database, orderId: number) {
  const resolved = await resolveOrderEmail(DB, orderId);
  if (!resolved) return;
  const { email, order } = resolved;

  const outletName = order.collection_outlet === "amk" ? "The Beauty Ritual Ang Mo Kio" : "The Beauty Ritual Somerset";

  try {
    await sendEmail({
      to: email,
      subject: `Your order is ready for collection — ${order.order_number}`,
      html: emailShell(
        `<h1 style="font-size:22px;margin:0 0 16px;">Ready for collection</h1>
         <p style="margin:0 0 16px;">Order <strong>${order.order_number}</strong> is ready for collection at <strong>${outletName}</strong>.</p>`,
      ),
      text: `Order ${order.order_number} is ready for collection at ${outletName}.`,
    });
  } catch {
    // Non-fatal.
  }
}

export async function sendOrderCancellationEmail(DB: D1Database, orderId: number) {
  const resolved = await resolveOrderEmail(DB, orderId);
  if (!resolved) return;
  const { email, order } = resolved;

  try {
    await sendEmail({
      to: email,
      subject: `Your order has been cancelled — ${order.order_number}`,
      html: emailShell(
        `<h1 style="font-size:22px;margin:0 0 16px;">Order cancelled</h1>
         <p style="margin:0 0 16px;">Order <strong>${order.order_number}</strong> has been cancelled. If you were charged, a refund will be processed to your original payment method.</p>`,
      ),
      text: `Order ${order.order_number} has been cancelled. If you were charged, a refund will be processed to your original payment method.`,
    });
  } catch {
    // Non-fatal.
  }
}

export async function sendRefundConfirmationEmail(DB: D1Database, orderId: number, refundCents: number) {
  const resolved = await resolveOrderEmail(DB, orderId);
  if (!resolved) return;
  const { email, order } = resolved;

  try {
    await sendEmail({
      to: email,
      subject: `Refund processed — ${order.order_number}`,
      html: emailShell(
        `<h1 style="font-size:22px;margin:0 0 16px;">Your refund has been processed</h1>
         <p style="margin:0 0 16px;">A refund of <strong>$${(refundCents / 100).toFixed(2)}</strong> for order <strong>${order.order_number}</strong> has been issued to your original payment method.</p>`,
      ),
      text: `A refund of $${(refundCents / 100).toFixed(2)} for order ${order.order_number} has been issued to your original payment method.`,
    });
  } catch {
    // Non-fatal.
  }
}
