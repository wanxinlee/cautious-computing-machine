import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { hashPassword, verifyPassword, createAdminSession, getCurrentAdmin, clearAdminSession } from "../auth.server";

export const adminSetupStatus = createServerFn({ method: "GET" }).handler(async () => {
  const { DB } = bindings();
  if (!DB) return { needsSetup: false };
  const row = await DB.prepare(`SELECT COUNT(*) as count FROM admin_users`).first<{ count: number }>();
  return { needsSetup: (row?.count ?? 0) === 0 };
});

const createFirstAdminSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  password: z.string().min(8, "Password must be at least 8 characters.").max(100),
  confirmPassword: z.string().min(8).max(100),
});

export const createFirstAdmin = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const parsed = createFirstAdminSchema.safeParse(data);
    if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid details.");
    if (parsed.data.password !== parsed.data.confirmPassword) throw new Error("Passwords do not match.");
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Admin storage is not available right now.");

    const existing = await DB.prepare(`SELECT COUNT(*) as count FROM admin_users`).first<{ count: number }>();
    if ((existing?.count ?? 0) > 0) {
      throw new Error("An admin account already exists. Please log in instead.");
    }

    const passwordHash = await hashPassword(data.password);
    const result = await DB.prepare(
      `INSERT INTO admin_users (email, password_hash, role) VALUES (?1, ?2, 'owner')`,
    )
      .bind(data.email.toLowerCase(), passwordHash)
      .run();

    const adminId = result.meta.last_row_id as number;
    await createAdminSession(adminId);
    return { ok: true as const };
  });

const adminLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  password: z.string().min(1, "Please enter your password.").max(100),
});

export const adminLogin = createServerFn({ method: "POST" })
  .validator(adminLoginSchema)
  .handler(async ({ data }) => {
    const { DB } = bindings();
    if (!DB) throw new Error("Admin storage is not available right now.");

    const row = await DB.prepare(`SELECT * FROM admin_users WHERE email = ?1`)
      .bind(data.email.toLowerCase())
      .first<{ id: number; email: string; password_hash: string; role: string }>();

    const invalidError = "Incorrect email or password.";
    if (!row) throw new Error(invalidError);

    const valid = await verifyPassword(data.password, row.password_hash);
    if (!valid) throw new Error(invalidError);

    await createAdminSession(row.id);
    return { ok: true as const };
  });

export const adminLogout = createServerFn({ method: "POST" }).handler(async () => {
  await clearAdminSession();
  return { ok: true as const };
});

export const getSessionAdmin = createServerFn({ method: "GET" }).handler(async () => {
  const row = await getCurrentAdmin();
  return { admin: row ? { id: row.id, email: row.email, role: row.role } : null };
});
