import type { D1Database } from "@cloudflare/workers-types";

import { sendEmail, emailShell } from "./email.server";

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
