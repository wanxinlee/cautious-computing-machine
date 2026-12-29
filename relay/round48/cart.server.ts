// Server-only cart cookie helpers. The cart is identified by a long-lived
// cookie token so it survives navigation and return visits without a login.
import { getCookie, setCookie } from "@tanstack/react-start/server";

import { bindings } from "./bindings.server";
import { randomToken } from "./auth.server";

const CART_COOKIE = "tbr_cart";
const CART_COOKIE_DAYS = 90;

export async function getOrCreateCartId(): Promise<string> {
  const { DB } = bindings();
  if (!DB) throw new Error("Cart storage is not available right now.");

  const existing = getCookie(CART_COOKIE);
  if (existing) {
    const row = await DB.prepare(`SELECT id FROM carts WHERE id = ?1`).bind(existing).first();
    if (row) return existing;
  }

  const id = randomToken(16);
  await DB.prepare(`INSERT INTO carts (id) VALUES (?1)`).bind(id).run();
  setCookie(CART_COOKIE, id, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: CART_COOKIE_DAYS * 24 * 60 * 60,
  });
  return id;
}

export function getCartIdIfExists(): string | undefined {
  return getCookie(CART_COOKIE);
}

export async function attachCartToCustomer(cartId: string, customerId: number): Promise<void> {
  const { DB } = bindings();
  if (!DB) return;
  await DB.prepare(`UPDATE carts SET customer_id = ?1, updated_at = datetime('now') WHERE id = ?2`)
    .bind(customerId, cartId)
    .run();
}
