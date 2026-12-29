import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { D1Database } from "@cloudflare/workers-types";

import { bindings } from "../bindings.server";
import { getCartIdIfExists } from "../cart.server";
import { getCurrentCustomer } from "../auth.server";
import { createPaymentIntent, retrievePaymentIntent } from "../stripe.server";
import { sendEmail, emailShell } from "../email.server";

interface CartRow {
  productId: number;
  quantity: number;
  priceCents: number;
  name: string;
  stockQuantity: number;
}

async function loadCartRows(DB: D1Database, cartId: string): Promise<CartRow[]> {
  const { results } = await DB.prepare(
    `SELECT ci.product_id as productId, ci.quantity as quantity, p.price_cents as priceCents,
            p.name as name, p.stock_quantity as stockQuantity
     FROM cart_items ci JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = ?1 AND p.is_published = 1`,
  )
    .bind(cartId)
    .all<CartRow>();
  return results;
}

function generateOrderNumber(): string {
  const stamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `TBR-${stamp}-${random}`;
}

const deliveryAddressSchema = z.object({
  recipientName: z.string().trim().min(1),
  contactNumber: z.string().trim().min(1),
  streetAddress: z.string().trim().min(1),
  blockUnit: z.string().trim().min(1),
  postalCode: z.string().trim().min(1),
  instructions: z.string().trim().optional(),
});

const createOrderSchema = z.object({
  customer: z.object({
    fullName: z.string().trim().min(1),
    email: z.string().trim().email(),
    phone: z.string().trim().min(1),
  }),
  fulfillment: z.discriminatedUnion("method", [
    z.object({ method: z.literal("delivery"), address: deliveryAddressSchema }),
    z.object({ method: z.literal("self_collection"), location: z.enum(["somerset", "amk"]) }),
  ]),
  discountCode: z.string().trim().optional(),
  agreedToTerms: z.literal(true),
});

export const createOrder = createServerFn({ method: "POST" })
  .validator(createOrderSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Checkout is not available right now.");

    const cartId = getCartIdIfExists();
    if (!cartId) throw new Error("Your bag is empty.");

    const rows = await loadCartRows(DB, cartId);
    if (rows.length === 0) throw new Error("Your bag is empty.");

    for (const row of rows) {
      if (row.quantity > row.stockQuantity) {
        throw new Error(`${row.name} only has ${row.stockQuantity} in stock.`);
      }
    }

    const subtotalCents = rows.reduce((sum, row) => sum + row.quantity * row.priceCents, 0);

    let discountCents = 0;
    let discountCode: string | null = null;
    let freeDelivery = false;

    if (data.discountCode) {
      const code = data.discountCode.trim().toUpperCase();
      const promo = await DB.prepare(`SELECT * FROM discount_codes WHERE code = ?1`)
        .bind(code)
        .first<{
          id: number;
          type: "percentage" | "fixed";
          amount: number;
          min_spend_cents: number;
          applies_to_product_id: number | null;
          free_delivery: number;
          starts_at: string | null;
          expires_at: string | null;
          usage_limit: number | null;
          times_used: number;
          is_active: number;
        }>();

      const now = new Date().toISOString();
      const valid =
        promo &&
        promo.is_active &&
        !(promo.starts_at && promo.starts_at > now) &&
        !(promo.expires_at && promo.expires_at < now) &&
        !(promo.usage_limit !== null && promo.times_used >= promo.usage_limit) &&
        subtotalCents >= promo.min_spend_cents &&
        !(promo.applies_to_product_id && !rows.some((row) => row.productId === promo.applies_to_product_id));

      if (valid && promo) {
        discountCode = code;
        freeDelivery = !!promo.free_delivery;
        discountCents =
          promo.type === "percentage"
            ? Math.round((subtotalCents * promo.amount) / 100)
            : Math.min(promo.amount, subtotalCents);
      }
    }

    const afterDiscount = Math.max(0, subtotalCents - discountCents);

    let deliveryFeeCents = 0;
    if (data.fulfillment.method === "delivery") {
      const settings = await DB.prepare(`SELECT * FROM delivery_settings WHERE id = 1`).first<{
        delivery_enabled: number;
        delivery_fee_cents: number;
        free_delivery_threshold_cents: number | null;
      }>();
      if (!settings?.delivery_enabled) throw new Error("Delivery is not currently available.");
      const belowThreshold =
        !settings.free_delivery_threshold_cents || afterDiscount < settings.free_delivery_threshold_cents;
      deliveryFeeCents = belowThreshold && !freeDelivery ? settings.delivery_fee_cents : 0;
    }

    const totalCents = afterDiscount + deliveryFeeCents;
    const customer = await getCurrentCustomer();
    const orderNumber = generateOrderNumber();

    const deliveryFields =
      data.fulfillment.method === "delivery"
        ? {
            delivery_recipient_name: data.fulfillment.address.recipientName,
            delivery_phone: data.fulfillment.address.contactNumber,
            delivery_street_address: data.fulfillment.address.streetAddress,
            delivery_unit_number: data.fulfillment.address.blockUnit,
            delivery_postal_code: data.fulfillment.address.postalCode,
            delivery_instructions: data.fulfillment.address.instructions ?? null,
            collection_outlet: null,
          }
        : {
            delivery_recipient_name: null,
            delivery_phone: null,
            delivery_street_address: null,
            delivery_unit_number: null,
            delivery_postal_code: null,
            delivery_instructions: null,
            collection_outlet: data.fulfillment.location,
          };

    const insert = await DB.prepare(
      `INSERT INTO orders (
        order_number, customer_id, guest_name, guest_email, guest_phone,
        fulfillment_method, delivery_recipient_name, delivery_phone, delivery_street_address, delivery_unit_number,
        delivery_postal_code, delivery_instructions, collection_outlet,
        subtotal_cents, discount_cents, discount_code, delivery_fee_cents, total_cents,
        payment_status, fulfillment_status
      ) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16, ?17, ?18, 'pending', 'processing')`,
    )
      .bind(
        orderNumber,
        customer?.id ?? null,
        customer ? null : data.customer.fullName,
        customer ? null : data.customer.email,
        customer ? null : data.customer.phone,
        data.fulfillment.method,
        deliveryFields.delivery_recipient_name,
        deliveryFields.delivery_phone,
        deliveryFields.delivery_street_address,
        deliveryFields.delivery_unit_number,
        deliveryFields.delivery_postal_code,
        deliveryFields.delivery_instructions,
        deliveryFields.collection_outlet,
        subtotalCents,
        discountCents,
        discountCode,
        deliveryFeeCents,
        totalCents,
      )
      .run();

    const orderId = insert.meta.last_row_id as number;

    for (const row of rows) {
      await DB.prepare(
        `INSERT INTO order_items (order_id, product_id, product_name, unit_price_cents, quantity, line_total_cents)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
      )
        .bind(orderId, row.productId, row.name, row.priceCents, row.quantity, row.priceCents * row.quantity)
        .run();
      await DB.prepare(`UPDATE products SET stock_quantity = stock_quantity - ?1 WHERE id = ?2`)
        .bind(row.quantity, row.productId)
        .run();
    }

    if (discountCode) {
      await DB.prepare(`UPDATE discount_codes SET times_used = times_used + 1 WHERE code = ?1`)
        .bind(discountCode)
        .run();
    }

    await DB.prepare(`DELETE FROM cart_items WHERE cart_id = ?1`).bind(cartId).run();

    if (totalCents <= 0) {
      await DB.prepare(`UPDATE orders SET payment_status = 'paid' WHERE id = ?1`).bind(orderId).run();
      return { orderId, orderNumber, totalCents, clientSecret: null };
    }

    const paymentIntent = await createPaymentIntent({
      amountCents: totalCents,
      orderNumber,
      orderId,
      receiptEmail: customer?.email ?? data.customer.email,
    });

    await DB.prepare(`UPDATE orders SET stripe_payment_intent_id = ?1 WHERE id = ?2`)
      .bind(paymentIntent.id, orderId)
      .run();

    return { orderId, orderNumber, totalCents, clientSecret: paymentIntent.client_secret };
  });

export const getStripePublishableKey = createServerFn({ method: "GET" }).handler(async () => {
  return { publishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? null };
});

export const getOrderByNumber = createServerFn({ method: "GET" })
  .validator(z.object({ orderNumber: z.string() }))
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Not available.");

    const order = await DB.prepare(`SELECT * FROM orders WHERE order_number = ?1`)
      .bind(data.orderNumber)
      .first<Record<string, unknown>>();
    if (!order) throw new Error("Order not found.");

    const { results: items } = await DB.prepare(
      `SELECT product_name as productName, unit_price_cents as unitPriceCents, quantity
       FROM order_items WHERE order_id = ?1`,
    )
      .bind(order.id)
      .all();

    return { order, items };
  });

export const checkPaymentStatus = createServerFn({ method: "POST" })
  .validator(z.object({ orderNumber: z.string() }))
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Not available.");

    const order = await DB.prepare(`SELECT * FROM orders WHERE order_number = ?1`)
      .bind(data.orderNumber)
      .first<{ id: number; payment_status: string; stripe_payment_intent_id: string | null }>();
    if (!order) throw new Error("Order not found.");

    if (order.payment_status === "paid" || !order.stripe_payment_intent_id) {
      return { paymentStatus: order.payment_status };
    }

    const intent = await retrievePaymentIntent(order.stripe_payment_intent_id);
    if (intent.status === "succeeded" && order.payment_status !== "paid") {
      await DB.prepare(`UPDATE orders SET payment_status = 'paid' WHERE id = ?1`).bind(order.id).run();
      await sendOrderConfirmationEmail(DB, order.id);
      return { paymentStatus: "paid" };
    }

    return { paymentStatus: order.payment_status };
  });

export async function sendOrderConfirmationEmail(DB: D1Database, orderId: number) {
  const order = await DB.prepare(`SELECT * FROM orders WHERE id = ?1`).bind(orderId).first<{
    order_number: string;
    guest_email: string | null;
    customer_id: number | null;
    total_cents: number;
  }>();
  if (!order) return;

  let email = order.guest_email;
  if (!email && order.customer_id) {
    const customer = await DB.prepare(`SELECT email FROM customers WHERE id = ?1`)
      .bind(order.customer_id)
      .first<{ email: string }>();
    email = customer?.email ?? null;
  }
  if (!email) return;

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
