import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getOrCreateCartId, getCartIdIfExists } from "../cart.server";

export interface CartItemView {
  productId: number;
  slug: string;
  name: string;
  image: string | null;
  unitPriceCents: number;
  compareAtPriceCents: number | null;
  quantity: number;
  stockQuantity: number;
  lineTotalCents: number;
}

export interface CartSummary {
  items: CartItemView[];
  itemCount: number;
  subtotalCents: number;
}

async function loadCart(cartId: string): Promise<CartSummary> {
  const { DB } = bindings();
  if (!DB) return { items: [], itemCount: 0, subtotalCents: 0 };

  const { results } = await DB.prepare(
    `SELECT
       ci.product_id as productId,
       p.slug as slug,
       p.name as name,
       p.price_cents as unitPriceCents,
       p.compare_at_price_cents as compareAtPriceCents,
       p.stock_quantity as stockQuantity,
       ci.quantity as quantity,
       (SELECT url FROM product_images WHERE product_id = p.id ORDER BY sort_order LIMIT 1) as image
     FROM cart_items ci
     JOIN products p ON p.id = ci.product_id
     WHERE ci.cart_id = ?1
     ORDER BY ci.id`,
  )
    .bind(cartId)
    .all<{
      productId: number;
      slug: string;
      name: string;
      unitPriceCents: number;
      compareAtPriceCents: number | null;
      stockQuantity: number;
      quantity: number;
      image: string | null;
    }>();

  const items: CartItemView[] = results.map((row) => ({
    ...row,
    lineTotalCents: row.unitPriceCents * row.quantity,
  }));

  return {
    items,
    itemCount: items.reduce((sum, item) => sum + item.quantity, 0),
    subtotalCents: items.reduce((sum, item) => sum + item.lineTotalCents, 0),
  };
}

export const getCart = createServerFn({ method: "GET" }).handler(async () => {
  const cartId = getCartIdIfExists();
  if (!cartId) return { items: [], itemCount: 0, subtotalCents: 0 } satisfies CartSummary;
  return loadCart(cartId);
});

const addToCartSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(1).max(99).default(1),
});

export const addToCart = createServerFn({ method: "POST" })
  .validator(addToCartSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Cart storage is not available right now.");

    const product = await DB.prepare(
      `SELECT id, stock_quantity, is_published FROM products WHERE id = ?1`,
    )
      .bind(data.productId)
      .first<{ id: number; stock_quantity: number; is_published: number }>();

    if (!product || !product.is_published) throw new Error("This product is not available.");
    if (product.stock_quantity <= 0) throw new Error("This product is currently out of stock.");

    const cartId = await getOrCreateCartId();

    const existing = await DB.prepare(
      `SELECT quantity FROM cart_items WHERE cart_id = ?1 AND product_id = ?2`,
    )
      .bind(cartId, data.productId)
      .first<{ quantity: number }>();

    const nextQuantity = Math.min(
      product.stock_quantity,
      (existing?.quantity ?? 0) + data.quantity,
    );

    if (existing) {
      await DB.prepare(
        `UPDATE cart_items SET quantity = ?1, updated_at = datetime('now') WHERE cart_id = ?2 AND product_id = ?3`,
      )
        .bind(nextQuantity, cartId, data.productId)
        .run();
    } else {
      await DB.prepare(
        `INSERT INTO cart_items (cart_id, product_id, quantity) VALUES (?1, ?2, ?3)`,
      )
        .bind(cartId, data.productId, nextQuantity)
        .run();
    }

    return loadCart(cartId);
  });

const updateCartItemSchema = z.object({
  productId: z.number().int().positive(),
  quantity: z.number().int().min(0).max(99),
});

export const updateCartItem = createServerFn({ method: "POST" })
  .validator(updateCartItemSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Cart storage is not available right now.");
    const cartId = getCartIdIfExists();
    if (!cartId) return { items: [], itemCount: 0, subtotalCents: 0 } satisfies CartSummary;

    if (data.quantity <= 0) {
      await DB.prepare(`DELETE FROM cart_items WHERE cart_id = ?1 AND product_id = ?2`)
        .bind(cartId, data.productId)
        .run();
      return loadCart(cartId);
    }

    const product = await DB.prepare(`SELECT stock_quantity FROM products WHERE id = ?1`)
      .bind(data.productId)
      .first<{ stock_quantity: number }>();
    const clamped = Math.min(data.quantity, product?.stock_quantity ?? data.quantity);

    await DB.prepare(
      `UPDATE cart_items SET quantity = ?1, updated_at = datetime('now') WHERE cart_id = ?2 AND product_id = ?3`,
    )
      .bind(clamped, cartId, data.productId)
      .run();

    return loadCart(cartId);
  });

const removeCartItemSchema = z.object({ productId: z.number().int().positive() });

export const removeCartItem = createServerFn({ method: "POST" })
  .validator(removeCartItemSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Cart storage is not available right now.");
    const cartId = getCartIdIfExists();
    if (!cartId) return { items: [], itemCount: 0, subtotalCents: 0 } satisfies CartSummary;

    await DB.prepare(`DELETE FROM cart_items WHERE cart_id = ?1 AND product_id = ?2`)
      .bind(cartId, data.productId)
      .run();

    return loadCart(cartId);
  });
