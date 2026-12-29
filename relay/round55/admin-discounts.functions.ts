import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getCurrentAdmin } from "../auth.server";

async function requireAdmin(): Promise<void> {
  const admin = await getCurrentAdmin();
  if (!admin) throw new Error("Please log in to the admin dashboard to continue.");
}

export interface AdminDiscountRow {
  id: number;
  code: string;
  type: "percentage" | "fixed";
  amount: number;
  minSpendCents: number;
  appliesToProductId: number | null;
  freeDelivery: boolean;
  startsAt: string | null;
  expiresAt: string | null;
  usageLimit: number | null;
  timesUsed: number;
  isActive: boolean;
}

export const listDiscountCodesAdmin = createServerFn({ method: "GET" }).handler(async (): Promise<AdminDiscountRow[]> => {
  await requireAdmin();
  const { DB } = bindings();
  if (!DB) return [];

  const { results } = await DB.prepare(
    `SELECT id, code, type, amount, min_spend_cents as minSpendCents, applies_to_product_id as appliesToProductId,
            free_delivery as freeDelivery, starts_at as startsAt, expires_at as expiresAt,
            usage_limit as usageLimit, times_used as timesUsed, is_active as isActive
     FROM discount_codes ORDER BY created_at DESC`,
  ).all<Omit<AdminDiscountRow, "freeDelivery" | "isActive"> & { freeDelivery: number; isActive: number }>();

  return results.map((row) => ({ ...row, freeDelivery: !!row.freeDelivery, isActive: !!row.isActive }));
});

const discountSchema = z.object({
  code: z
    .string()
    .trim()
    .min(1, "Please enter a code.")
    .max(40)
    .transform((v) => v.toUpperCase()),
  type: z.enum(["percentage", "fixed"]),
  amount: z.number().int().min(1),
  minSpendCents: z.number().int().min(0).optional().default(0),
  appliesToProductId: z.number().int().optional().nullable(),
  freeDelivery: z.boolean().optional().default(false),
  startsAt: z.string().optional().nullable(),
  expiresAt: z.string().optional().nullable(),
  usageLimit: z.number().int().min(1).optional().nullable(),
  isActive: z.boolean().optional().default(true),
});

export const createDiscountCode = createServerFn({ method: "POST" })
  .validator(discountSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Discount storage is not available right now.");

    if (data.type === "percentage" && data.amount > 100) {
      throw new Error("Percentage discounts cannot exceed 100%.");
    }

    const existing = await DB.prepare(`SELECT id FROM discount_codes WHERE code = ?1`).bind(data.code).first();
    if (existing) throw new Error("A discount code with this code already exists.");

    await DB.prepare(
      `INSERT INTO discount_codes
         (code, type, amount, min_spend_cents, applies_to_product_id, free_delivery, starts_at, expires_at, usage_limit, is_active)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)`,
    )
      .bind(
        data.code,
        data.type,
        data.amount,
        data.minSpendCents,
        data.appliesToProductId ?? null,
        data.freeDelivery ? 1 : 0,
        data.startsAt ?? null,
        data.expiresAt ?? null,
        data.usageLimit ?? null,
        data.isActive ? 1 : 0,
      )
      .run();

    return { ok: true as const };
  });

export const updateDiscountCode = createServerFn({ method: "POST" })
  .validator(discountSchema.extend({ id: z.number() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Discount storage is not available right now.");

    if (data.type === "percentage" && data.amount > 100) {
      throw new Error("Percentage discounts cannot exceed 100%.");
    }

    await DB.prepare(
      `UPDATE discount_codes SET code = ?1, type = ?2, amount = ?3, min_spend_cents = ?4, applies_to_product_id = ?5,
         free_delivery = ?6, starts_at = ?7, expires_at = ?8, usage_limit = ?9, is_active = ?10
       WHERE id = ?11`,
    )
      .bind(
        data.code,
        data.type,
        data.amount,
        data.minSpendCents,
        data.appliesToProductId ?? null,
        data.freeDelivery ? 1 : 0,
        data.startsAt ?? null,
        data.expiresAt ?? null,
        data.usageLimit ?? null,
        data.isActive ? 1 : 0,
        data.id,
      )
      .run();

    return { ok: true as const };
  });

export const deleteDiscountCode = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Discount storage is not available right now.");

    await DB.prepare(`DELETE FROM discount_codes WHERE id = ?1`).bind(data.id).run();
    return { ok: true as const };
  });
