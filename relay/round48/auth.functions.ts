import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import {
  hashPassword,
  verifyPassword,
  randomToken,
  createCustomerSession,
  getCurrentCustomer,
  clearCustomerSession,
  type CustomerRow,
} from "../auth.server";
import { sendEmail, renderVerifyEmail, renderPasswordResetEmail, renderWelcomeEmail } from "../email.server";
import { getCartIdIfExists, attachCartToCustomer } from "../cart.server";

function publicCustomer(row: CustomerRow) {
  return {
    id: row.id,
    email: row.email,
    firstName: row.first_name,
    lastName: row.last_name,
    phone: row.phone,
    emailVerified: !!row.email_verified,
  };
}

// ---------------------------------------------------------------------------
// Register
// ---------------------------------------------------------------------------
const registerSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name.").max(80),
  lastName: z.string().trim().min(1, "Please enter your last name.").max(80),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(6, "Please enter a valid mobile number.").max(30),
  password: z.string().min(8, "Password must be at least 8 characters.").max(100),
  confirmPassword: z.string().min(8).max(100),
  agreeToTerms: z.literal(true, {
    error: "Please agree to the Terms & Conditions and Privacy Policy.",
  }),
  marketingConsent: z.boolean().optional().default(false),
});

export const registerCustomer = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const parsed = registerSchema.safeParse(data);
    if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid details.");
    if (parsed.data.password !== parsed.data.confirmPassword) {
      throw new Error("Passwords do not match.");
    }
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    const email = data.email.toLowerCase();
    const existing = await DB.prepare(`SELECT id FROM customers WHERE email = ?1`).bind(email).first();
    if (existing) throw new Error("An account with this email already exists. Try logging in instead.");

    const passwordHash = await hashPassword(data.password);
    const result = await DB.prepare(
      `INSERT INTO customers (email, password_hash, first_name, last_name, phone, marketing_consent)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6)`,
    )
      .bind(email, passwordHash, data.firstName, data.lastName, data.phone, data.marketingConsent ? 1 : 0)
      .run();

    const customerId = result.meta.last_row_id as number;

    const token = randomToken();
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000).toISOString();
    await DB.prepare(
      `INSERT INTO email_verification_tokens (token, customer_id, expires_at) VALUES (?1, ?2, ?3)`,
    )
      .bind(token, customerId, expiresAt)
      .run();

    let emailSent = false;
    try {
      const { subject, html, text } = renderVerifyEmail(data.firstName, token);
      await sendEmail({ to: email, subject, html, text });
      emailSent = true;
    } catch {
      // Account still works without email verification configured yet.
    }

    await createCustomerSession(customerId, true);
    const cartId = getCartIdIfExists();
    if (cartId) await attachCartToCustomer(cartId, customerId);

    return { ok: true as const, emailSent };
  });

// ---------------------------------------------------------------------------
// Login
// ---------------------------------------------------------------------------
const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  password: z.string().min(1, "Please enter your password.").max(100),
  remember: z.boolean().optional().default(false),
});

export const loginCustomer = createServerFn({ method: "POST" })
  .validator(loginSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    const email = data.email.toLowerCase();
    const row = await DB.prepare(`SELECT * FROM customers WHERE email = ?1`)
      .bind(email)
      .first<CustomerRow>();

    const invalidError = "Incorrect email or password.";
    if (!row) throw new Error(invalidError);

    const valid = await verifyPassword(data.password, row.password_hash);
    if (!valid) throw new Error(invalidError);

    await createCustomerSession(row.id, data.remember ?? false);
    const cartId = getCartIdIfExists();
    if (cartId) await attachCartToCustomer(cartId, row.id);
    return { ok: true as const, customer: publicCustomer(row) };
  });

// ---------------------------------------------------------------------------
// Logout
// ---------------------------------------------------------------------------
export const logoutCustomer = createServerFn({ method: "POST" }).handler(async () => {
  await clearCustomerSession();
  return { ok: true as const };
});

// ---------------------------------------------------------------------------
// Current session (for header / account gating)
// ---------------------------------------------------------------------------
export const getSessionCustomer = createServerFn({ method: "GET" }).handler(async () => {
  const row = await getCurrentCustomer();
  return { customer: row ? publicCustomer(row) : null };
});

// ---------------------------------------------------------------------------
// Forgot / reset password
// ---------------------------------------------------------------------------
const forgotPasswordSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(160),
});

export const requestPasswordReset = createServerFn({ method: "POST" })
  .validator(forgotPasswordSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) return { ok: true as const };

    const email = data.email.toLowerCase();
    const row = await DB.prepare(`SELECT id, first_name FROM customers WHERE email = ?1`)
      .bind(email)
      .first<{ id: number; first_name: string }>();

    // Always report success, whether or not the account exists, so this
    // cannot be used to discover which emails have an account.
    if (!row) return { ok: true as const };

    const token = randomToken();
    const expiresAt = new Date(Date.now() + 60 * 60 * 1000).toISOString();
    await DB.prepare(
      `INSERT INTO password_reset_tokens (token, customer_id, expires_at) VALUES (?1, ?2, ?3)`,
    )
      .bind(token, row.id, expiresAt)
      .run();

    try {
      const { subject, html, text } = renderPasswordResetEmail(row.first_name, token);
      await sendEmail({ to: email, subject, html, text });
    } catch {
      // Reset link still exists even if delivery isn't configured yet.
    }

    return { ok: true as const };
  });

const resetPasswordSchema = z.object({
  token: z.string().min(1),
  password: z.string().min(8, "Password must be at least 8 characters.").max(100),
  confirmPassword: z.string().min(8).max(100),
});

export const resetPassword = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const parsed = resetPasswordSchema.safeParse(data);
    if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid details.");
    if (parsed.data.password !== parsed.data.confirmPassword) {
      throw new Error("Passwords do not match.");
    }
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    const row = await DB.prepare(
      `SELECT customer_id FROM password_reset_tokens
       WHERE token = ?1 AND used_at IS NULL AND expires_at > datetime('now')`,
    )
      .bind(data.token)
      .first<{ customer_id: number }>();

    if (!row) throw new Error("This reset link is invalid or has expired. Please request a new one.");

    const passwordHash = await hashPassword(data.password);
    await DB.prepare(`UPDATE customers SET password_hash = ?1, updated_at = datetime('now') WHERE id = ?2`)
      .bind(passwordHash, row.customer_id)
      .run();
    await DB.prepare(`UPDATE password_reset_tokens SET used_at = datetime('now') WHERE token = ?1`)
      .bind(data.token)
      .run();

    await createCustomerSession(row.customer_id, true);
    return { ok: true as const };
  });

// ---------------------------------------------------------------------------
// Email verification
// ---------------------------------------------------------------------------
const verifyEmailSchema = z.object({ token: z.string().min(1) });

export const verifyEmailToken = createServerFn({ method: "POST" })
  .validator(verifyEmailSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    const row = await DB.prepare(
      `SELECT customer_id FROM email_verification_tokens
       WHERE token = ?1 AND used_at IS NULL AND expires_at > datetime('now')`,
    )
      .bind(data.token)
      .first<{ customer_id: number }>();

    if (!row) throw new Error("This verification link is invalid or has expired.");

    const customer = await DB.prepare(`SELECT first_name, email, email_verified FROM customers WHERE id = ?1`)
      .bind(row.customer_id)
      .first<{ first_name: string; email: string; email_verified: number }>();

    await DB.prepare(`UPDATE customers SET email_verified = 1, updated_at = datetime('now') WHERE id = ?1`)
      .bind(row.customer_id)
      .run();
    await DB.prepare(`UPDATE email_verification_tokens SET used_at = datetime('now') WHERE token = ?1`)
      .bind(data.token)
      .run();

    if (customer && !customer.email_verified) {
      try {
        const { subject, html, text } = renderWelcomeEmail(customer.first_name);
        await sendEmail({ to: customer.email, subject, html, text });
      } catch {
        // Non-critical.
      }
    }

    return { ok: true as const };
  });
