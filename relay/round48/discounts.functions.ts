import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getCartIdIfExists } from "../cart.server";
import { formatCents } from "../money";

interface DiscountRow {
  id: number;
  code: string;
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
}

export interface AppliedDiscount {
  code: string;
  type: "percentage" | "fixed";
  amount: number;
  freeDelivery: boolean;
  discountCents: number;
}

const validateSchema = z.object({ code: z.string().trim().min(1).max(40) });

export const validateDiscountCode = createServerFn({ method: "POST" })
  .validator(validateSchema)
  .handler(async ({ data }): Promise<AppliedDiscount> => {
    const { DB } = bindings();
    if (!DB) throw new Error("Discount codes are not available right now.");

    const code = data.code.trim().toUpperCase();
    const promo = await DB.prepare(`SELECT * FROM discount_codes WHERE code = ?1`)
      .bind(code)
      .first<DiscountRow>();

    if (!promo || !promo.is_active) throw new Error("This discount code is not valid.");

    const now = new Date().toISOString();
    if (promo.starts_at && promo.starts_at > now) throw new Error("This discount code is not active yet.");
    if (promo.expires_at && promo.expires_at < now) throw new Error("This discount code has expired.");
    if (promo.usage_limit !== null && promo.times_used >= promo.usage_limit) {
      throw new Error("This discount code has reached its usage limit.");
    }

    const cartId = getCartIdIfExists();
    let subtotalCents = 0;
    let productIds: number[] = [];

    if (cartId) {
      const { results } = await DB.prepare(
        `SELECT ci.product_id as productId, ci.quantity as quantity, p.price_cents as priceCents
         FROM cart_items ci JOIN products p ON p.id = ci.product_id
         WHERE ci.cart_id = ?1`,
      )
        .bind(cartId)
        .all<{ productId: number; quantity: number; priceCents: number }>();
      subtotalCents = results.reduce((sum, row) => sum + row.quantity * row.priceCents, 0);
      productIds = results.map((row) => row.productId);
    }

    if (subtotalCents < promo.min_spend_cents) {
      throw new Error(`Spend at least ${formatCents(promo.min_spend_cents)} to use this code.`);
    }
    if (promo.applies_to_product_id && !productIds.includes(promo.applies_to_product_id)) {
      throw new Error("This code only applies to a specific product that isn't in your bag.");
    }

    const discountCents =
      promo.type === "percentage"
        ? Math.round((subtotalCents * promo.amount) / 100)
        : Math.min(promo.amount, subtotalCents);

    return {
      code,
      type: promo.type,
      amount: promo.amount,
      freeDelivery: !!promo.free_delivery,
      discountCents,
    };
  });
