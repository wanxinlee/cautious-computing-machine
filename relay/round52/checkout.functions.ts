import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { D1Database } from "@cloudflare/workers-types";

import { bindings } from "../bindings.server";
import { getCartIdIfExists } from "../cart.server";
import { getCurrentCustomer } from "../auth.server";
import { createPaymentIntent, retrievePaymentIntent } from "../stripe.server";
import { sendOrderConfirmationEmail } from "../orders.server";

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
      return { orderId, orderNumber, totalCents, clientSecret: null, paid: true };
    }

    try {
      const paymentIntent = await createPaymentIntent({
        amountCents: totalCents,
        orderNumber,
        orderId,
        receiptEmail: customer?.email ?? data.customer.email,
      });

      await DB.prepare(`UPDATE orders SET stripe_payment_intent_id = ?1 WHERE id = ?2`)
        .bind(paymentIntent.id, orderId)
        .run();

      return { orderId, orderNumber, totalCents, clientSecret: paymentIntent.client_secret, paid: false };
    } catch {
      // The order itself is already saved (stock reserved, cart cleared). Payment processing
      // isn't configured yet — surface the order so the customer sees it was recorded, and let
      // the Payment step explain that payment isn't available yet instead of losing the order.
      return { orderId, orderNumber, totalCents, clientSecret: null, paid: false };
    }
  });

export const getStripePublishableKey = createServerFn({ method: "GET" }).handler(async () => {
  return { publishableKey: process.env.STRIPE_PUBLISHABLE_KEY ?? null };
});

interface OrderDetailRow {
  id: number;
  order_number: string;
  fulfillment_method: "delivery" | "self_collection";
  collection_outlet: string | null;
  delivery_recipient_name: string | null;
  delivery_street_address: string | null;
  delivery_unit_number: string | null;
  delivery_postal_code: string | null;
  subtotal_cents: number;
  discount_cents: number;
  discount_code: string | null;
  delivery_fee_cents: number;
  total_cents: number;
  payment_status: string;
  fulfillment_status: string;
  tracking_carrier: string | null;
  tracking_number: string | null;
  created_at: string;
}

export const getOrderByNumber = createServerFn({ method: "GET" })
  .validator(z.object({ orderNumber: z.string() }))
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Not available.");

    const order = await DB.prepare(`SELECT * FROM orders WHERE order_number = ?1`)
      .bind(data.orderNumber)
      .first<OrderDetailRow>();
    if (!order) throw new Error("Order not found.");

    const { results: items } = await DB.prepare(
      `SELECT product_name as productName, unit_price_cents as unitPriceCents, quantity
       FROM order_items WHERE order_id = ?1`,
    )
      .bind(order.id)
      .all<{ productName: string; unitPriceCents: number; quantity: number }>();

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
