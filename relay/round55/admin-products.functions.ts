import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getCurrentAdmin } from "../auth.server";

async function requireAdmin(): Promise<void> {
  const admin = await getCurrentAdmin();
  if (!admin) throw new Error("Please log in to the admin dashboard to continue.");
}

export interface AdminProductRow {
  id: number;
  slug: string;
  name: string;
  category: string | null;
  priceCents: number;
  compareAtPriceCents: number | null;
  stockQuantity: number;
  isPublished: boolean;
  images: string[];
}

export const listProductsAdmin = createServerFn({ method: "GET" }).handler(async (): Promise<AdminProductRow[]> => {
  await requireAdmin();
  const { DB } = bindings();
  if (!DB) return [];

  const { results: products } = await DB.prepare(
    `SELECT id, slug, name, category, price_cents as priceCents, compare_at_price_cents as compareAtPriceCents,
            stock_quantity as stockQuantity, is_published as isPublished
     FROM products ORDER BY id`,
  ).all<{
    id: number;
    slug: string;
    name: string;
    category: string | null;
    priceCents: number;
    compareAtPriceCents: number | null;
    stockQuantity: number;
    isPublished: number;
  }>();

  const { results: images } = await DB.prepare(
    `SELECT product_id as productId, url FROM product_images ORDER BY sort_order`,
  ).all<{ productId: number; url: string }>();

  return products.map((p) => ({
    ...p,
    isPublished: !!p.isPublished,
    images: images.filter((img) => img.productId === p.id).map((img) => img.url),
  }));
});

const productSchema = z.object({
  slug: z
    .string()
    .trim()
    .min(1, "Please enter a slug.")
    .max(100)
    .regex(/^[a-z0-9-]+$/, "Slug may only contain lowercase letters, numbers and hyphens."),
  name: z.string().trim().min(1, "Please enter a product name.").max(200),
  category: z.string().trim().max(60).optional(),
  priceCents: z.number().int().min(0),
  compareAtPriceCents: z.number().int().min(0).optional().nullable(),
  stockQuantity: z.number().int().min(0),
  isPublished: z.boolean(),
});

export const createProduct = createServerFn({ method: "POST" })
  .validator(productSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Product storage is not available right now.");

    const existing = await DB.prepare(`SELECT id FROM products WHERE slug = ?1`).bind(data.slug).first();
    if (existing) throw new Error("A product with this slug already exists.");

    await DB.prepare(
      `INSERT INTO products (slug, name, category, price_cents, compare_at_price_cents, stock_quantity, is_published)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)`,
    )
      .bind(
        data.slug,
        data.name,
        data.category ?? null,
        data.priceCents,
        data.compareAtPriceCents ?? null,
        data.stockQuantity,
        data.isPublished ? 1 : 0,
      )
      .run();

    return { ok: true as const };
  });

export const updateProduct = createServerFn({ method: "POST" })
  .validator(productSchema.extend({ id: z.number() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Product storage is not available right now.");

    await DB.prepare(
      `UPDATE products SET slug = ?1, name = ?2, category = ?3, price_cents = ?4, compare_at_price_cents = ?5,
         stock_quantity = ?6, is_published = ?7, updated_at = datetime('now')
       WHERE id = ?8`,
    )
      .bind(
        data.slug,
        data.name,
        data.category ?? null,
        data.priceCents,
        data.compareAtPriceCents ?? null,
        data.stockQuantity,
        data.isPublished ? 1 : 0,
        data.id,
      )
      .run();

    return { ok: true as const };
  });

export const setProductPublished = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number(), isPublished: z.boolean() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Product storage is not available right now.");

    await DB.prepare(`UPDATE products SET is_published = ?1, updated_at = datetime('now') WHERE id = ?2`)
      .bind(data.isPublished ? 1 : 0, data.id)
      .run();

    return { ok: true as const };
  });

export const addProductImage = createServerFn({ method: "POST" })
  .validator(z.object({ productId: z.number(), url: z.string().trim().min(1).max(500) }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Product storage is not available right now.");

    const maxSort = await DB.prepare(
      `SELECT COALESCE(MAX(sort_order), -1) as maxSort FROM product_images WHERE product_id = ?1`,
    )
      .bind(data.productId)
      .first<{ maxSort: number }>();

    await DB.prepare(`INSERT OR IGNORE INTO product_images (product_id, url, sort_order) VALUES (?1, ?2, ?3)`)
      .bind(data.productId, data.url, (maxSort?.maxSort ?? -1) + 1)
      .run();

    return { ok: true as const };
  });

export const removeProductImage = createServerFn({ method: "POST" })
  .validator(z.object({ productId: z.number(), url: z.string() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Product storage is not available right now.");

    await DB.prepare(`DELETE FROM product_images WHERE product_id = ?1 AND url = ?2`)
      .bind(data.productId, data.url)
      .run();

    return { ok: true as const };
  });
