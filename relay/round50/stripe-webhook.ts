import { createFileRoute } from "@tanstack/react-router";

import { bindings } from "@/lib/bindings.server";
import { verifyStripeWebhookSignature } from "@/lib/stripe.server";
import { sendOrderConfirmationEmail } from "@/lib/api/checkout.functions";

export const Route = createFileRoute("/api/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
        if (!webhookSecret) {
          return new Response("Webhook not configured", { status: 503 });
        }

        const rawBody = await request.text();
        const signature = request.headers.get("stripe-signature");
        const valid = await verifyStripeWebhookSignature(rawBody, signature, webhookSecret);
        if (!valid) {
          return new Response("Invalid signature", { status: 400 });
        }

        const event = JSON.parse(rawBody) as {
          type: string;
          data: { object: { id: string; metadata?: { order_id?: string } } };
        };

        const { DB } = bindings();
        if (!DB) return new Response("ok", { status: 200 });

        const orderId = event.data.object.metadata?.order_id;

        if (event.type === "payment_intent.succeeded" && orderId) {
          const order = await DB.prepare(`SELECT payment_status FROM orders WHERE id = ?1`)
            .bind(orderId)
            .first<{ payment_status: string }>();
          if (order && order.payment_status !== "paid") {
            await DB.prepare(`UPDATE orders SET payment_status = 'paid' WHERE id = ?1`).bind(orderId).run();
            await sendOrderConfirmationEmail(DB, Number(orderId));
          }
        } else if (event.type === "payment_intent.payment_failed" && orderId) {
          await DB.prepare(
            `UPDATE orders SET payment_status = 'failed' WHERE id = ?1 AND payment_status != 'paid'`,
          )
            .bind(orderId)
            .run();
        }

        return new Response("ok", { status: 200 });
      },
    },
  },
});
