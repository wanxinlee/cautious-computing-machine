// Password hashing (PBKDF2 via Web Crypto — available in the Workers
// runtime, no extra dependency) and cookie-backed session helpers for both
// customer and admin accounts. Server-only: never imported from client code.
import { getCookie, setCookie, deleteCookie } from "@tanstack/react-start/server";

import { bindings } from "./bindings.server";

const PBKDF2_ITERATIONS = 100_000;

function toHex(bytes: Uint8Array): string {
  return Array.from(bytes)
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function fromHex(hex: string): Uint8Array {
  const bytes = new Uint8Array(hex.length / 2);
  for (let i = 0; i < bytes.length; i++) bytes[i] = parseInt(hex.substr(i * 2, 2), 16);
  return bytes;
}

async function pbkdf2(password: string, salt: Uint8Array, iterations: number): Promise<Uint8Array> {
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(password),
    "PBKDF2",
    false,
    ["deriveBits"],
  );
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", salt: salt as BufferSource, iterations, hash: "SHA-256" },
    keyMaterial,
    256,
  );
  return new Uint8Array(bits);
}

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2$${PBKDF2_ITERATIONS}$${toHex(salt)}$${toHex(hash)}`;
}

export async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const parts = stored.split("$");
  if (parts.length !== 4 || parts[0] !== "pbkdf2") return false;
  const iterations = parseInt(parts[1], 10);
  const salt = fromHex(parts[2]);
  const expected = fromHex(parts[3]);
  const actual = await pbkdf2(password, salt, iterations);
  if (actual.length !== expected.length) return false;
  let diff = 0;
  for (let i = 0; i < actual.length; i++) diff |= actual[i] ^ expected[i];
  return diff === 0;
}

export function randomToken(byteLength = 32): string {
  return toHex(crypto.getRandomValues(new Uint8Array(byteLength)));
}

// ---------------------------------------------------------------------------
// Customer sessions
// ---------------------------------------------------------------------------
const CUSTOMER_SESSION_COOKIE = "tbr_session";
const REMEMBER_DAYS = 30;
const DEFAULT_SESSION_DAYS = 1;

export interface CustomerRow {
  id: number;
  email: string;
  password_hash: string;
  first_name: string;
  last_name: string;
  phone: string;
  email_verified: number;
  marketing_consent: number;
  created_at: string;
}

export async function createCustomerSession(customerId: number, remember: boolean): Promise<void> {
  const { DB } = bindings();
  if (!DB) throw new Error("Account storage is not available right now.");
  const token = randomToken();
  const days = remember ? REMEMBER_DAYS : DEFAULT_SESSION_DAYS;
  const expiresAt = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toISOString();
  await DB.prepare(
    `INSERT INTO customer_sessions (token, customer_id, expires_at) VALUES (?1, ?2, ?3)`,
  )
    .bind(token, customerId, expiresAt)
    .run();
  setCookie(CUSTOMER_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: days * 24 * 60 * 60,
  });
}

export async function getCurrentCustomer(): Promise<CustomerRow | null> {
  const { DB } = bindings();
  if (!DB) return null;
  const token = getCookie(CUSTOMER_SESSION_COOKIE);
  if (!token) return null;
  const row = await DB.prepare(
    `SELECT c.* FROM customers c
     JOIN customer_sessions s ON s.customer_id = c.id
     WHERE s.token = ?1 AND s.expires_at > datetime('now')`,
  )
    .bind(token)
    .first<CustomerRow>();
  return row ?? null;
}

export async function clearCustomerSession(): Promise<void> {
  const { DB } = bindings();
  const token = getCookie(CUSTOMER_SESSION_COOKIE);
  if (DB && token) {
    await DB.prepare(`DELETE FROM customer_sessions WHERE token = ?1`).bind(token).run();
  }
  deleteCookie(CUSTOMER_SESSION_COOKIE, { path: "/" });
}

// ---------------------------------------------------------------------------
// Admin sessions (separate cookie + table from customer accounts)
// ---------------------------------------------------------------------------
const ADMIN_SESSION_COOKIE = "tbr_admin_session";
const ADMIN_SESSION_DAYS = 7;

export interface AdminRow {
  id: number;
  email: string;
  password_hash: string;
  role: string;
}

export async function createAdminSession(adminUserId: number): Promise<void> {
  const { DB } = bindings();
  if (!DB) throw new Error("Admin storage is not available right now.");
  const token = randomToken();
  const expiresAt = new Date(Date.now() + ADMIN_SESSION_DAYS * 24 * 60 * 60 * 1000).toISOString();
  await DB.prepare(
    `INSERT INTO admin_sessions (token, admin_user_id, expires_at) VALUES (?1, ?2, ?3)`,
  )
    .bind(token, adminUserId, expiresAt)
    .run();
  setCookie(ADMIN_SESSION_COOKIE, token, {
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    path: "/",
    maxAge: ADMIN_SESSION_DAYS * 24 * 60 * 60,
  });
}

export async function getCurrentAdmin(): Promise<AdminRow | null> {
  const { DB } = bindings();
  if (!DB) return null;
  const token = getCookie(ADMIN_SESSION_COOKIE);
  if (!token) return null;
  const row = await DB.prepare(
    `SELECT a.* FROM admin_users a
     JOIN admin_sessions s ON s.admin_user_id = a.id
     WHERE s.token = ?1 AND s.expires_at > datetime('now')`,
  )
    .bind(token)
    .first<AdminRow>();
  return row ?? null;
}

export async function clearAdminSession(): Promise<void> {
  const { DB } = bindings();
  const token = getCookie(ADMIN_SESSION_COOKIE);
  if (DB && token) {
    await DB.prepare(`DELETE FROM admin_sessions WHERE token = ?1`).bind(token).run();
  }
  deleteCookie(ADMIN_SESSION_COOKIE, { path: "/" });
}
