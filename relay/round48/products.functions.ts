import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";

export interface ProductListItem {
  id: number;
  slug: string;
  name: string;
  category: string | null;
  priceCents: number;
  compareAtPriceCents: number | null;
  stockQuantity: number;
  image: string | null;
  createdAt: string;
}

export const listProducts = createServerFn({ method: "GET" }).handler(async (): Promise<ProductListItem[]> => {
  const { DB } = bindings();
  if (!DB) return [];

  const { results } = await DB.prepare(
    `SELECT
       p.id as id,
       p.slug as slug,
       p.name as name,
       p.category as category,
       p.price_cents as priceCents,
       p.compare_at_price_cents as compareAtPriceCents,
       p.stock_quantity as stockQuantity,
       p.created_at as createdAt,
       (SELECT url FROM product_images WHERE product_id = p.id ORDER BY sort_order LIMIT 1) as image
     FROM products p
     WHERE p.is_published = 1
     ORDER BY p.id`,
  ).all<ProductListItem>();

  return results;
});

const getProductSchema = z.object({ slug: z.string().min(1) });

export interface ProductCommerceInfo {
  id: number;
  slug: string;
  priceCents: number;
  compareAtPriceCents: number | null;
  stockQuantity: number;
  isPublished: boolean;
}

export const getProductCommerceInfo = createServerFn({ method: "GET" })
  .validator(getProductSchema)
  .handler(async ({ data }): Promise<ProductCommerceInfo | null> => {
    const { DB } = bindings();
    if (!DB) return null;

    const row = await DB.prepare(
      `SELECT id, slug, price_cents as priceCents, compare_at_price_cents as compareAtPriceCents,
              stock_quantity as stockQuantity, is_published as isPublished
       FROM products WHERE slug = ?1`,
    )
      .bind(data.slug)
      .first<{
        id: number;
        slug: string;
        priceCents: number;
        compareAtPriceCents: number | null;
        stockQuantity: number;
        isPublished: number;
      }>();

    if (!row) return null;
    return { ...row, isPublished: !!row.isPublished };
  });
