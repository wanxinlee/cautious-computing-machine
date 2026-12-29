import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getCurrentAdmin } from "../auth.server";

async function requireAdmin(): Promise<void> {
  const admin = await getCurrentAdmin();
  if (!admin) throw new Error("Please log in to the admin dashboard to continue.");
}

export interface AdminCustomerRow {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  emailVerified: boolean;
  createdAt: string;
  orderCount: number;
  lifetimeSpendCents: number;
}

export const listCustomersAdmin = createServerFn({ method: "GET" }).handler(async (): Promise<AdminCustomerRow[]> => {
  await requireAdmin();
  const { DB } = bindings();
  if (!DB) return [];

  const { results } = await DB.prepare(
    `SELECT c.id as id, c.first_name as firstName, c.last_name as lastName, c.email as email, c.phone as phone,
            c.email_verified as emailVerified, c.created_at as createdAt,
            (SELECT COUNT(*) FROM orders WHERE customer_id = c.id) as orderCount,
            (SELECT COALESCE(SUM(total_cents), 0) FROM orders WHERE customer_id = c.id AND payment_status = 'paid') as lifetimeSpendCents
     FROM customers c
     ORDER BY c.created_at DESC`,
  ).all<Omit<AdminCustomerRow, "emailVerified"> & { emailVerified: number }>();

  return results.map((row) => ({ ...row, emailVerified: !!row.emailVerified }));
});

export interface AdminCustomerOrderSummary {
  orderNumber: string;
  createdAt: string;
  totalCents: number;
  paymentStatus: string;
  fulfillmentStatus: string;
}

export const getCustomerDetailAdmin = createServerFn({ method: "GET" })
  .validator(z.object({ customerId: z.number() }))
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Not available.");

    const customer = await DB.prepare(
      `SELECT id, first_name as firstName, last_name as lastName, email, phone,
              email_verified as emailVerified, created_at as createdAt
       FROM customers WHERE id = ?1`,
    )
      .bind(data.customerId)
      .first<{
        id: number;
        firstName: string;
        lastName: string;
        email: string;
        phone: string;
        emailVerified: number;
        createdAt: string;
      }>();
    if (!customer) throw new Error("Customer not found.");

    const { results: orders } = await DB.prepare(
      `SELECT order_number as orderNumber, created_at as createdAt, total_cents as totalCents,
              payment_status as paymentStatus, fulfillment_status as fulfillmentStatus
       FROM orders WHERE customer_id = ?1 ORDER BY created_at DESC`,
    )
      .bind(data.customerId)
      .all<AdminCustomerOrderSummary>();

    return { customer: { ...customer, emailVerified: !!customer.emailVerified }, orders };
  });
