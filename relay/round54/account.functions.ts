import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getCurrentCustomer, hashPassword, verifyPassword } from "../auth.server";

async function requireCustomerId(): Promise<number> {
  const customer = await getCurrentCustomer();
  if (!customer) throw new Error("Please log in to continue.");
  return customer.id;
}

// ---------------------------------------------------------------------------
// Profile
// ---------------------------------------------------------------------------
const updateProfileSchema = z.object({
  firstName: z.string().trim().min(1, "Please enter your first name.").max(80),
  lastName: z.string().trim().min(1, "Please enter your last name.").max(80),
  phone: z.string().trim().min(6, "Please enter a valid mobile number.").max(30),
});

export const updateProfile = createServerFn({ method: "POST" })
  .validator(updateProfileSchema)
  .handler(async ({ data }) => {
    const customerId = await requireCustomerId();
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    await DB.prepare(
      `UPDATE customers SET first_name = ?1, last_name = ?2, phone = ?3, updated_at = datetime('now') WHERE id = ?4`,
    )
      .bind(data.firstName, data.lastName, data.phone, customerId)
      .run();

    return { ok: true as const };
  });

const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, "Please enter your current password."),
  newPassword: z.string().min(8, "Password must be at least 8 characters.").max(100),
  confirmPassword: z.string().min(8).max(100),
});

export const changePassword = createServerFn({ method: "POST" })
  .validator((data: unknown) => {
    const parsed = changePasswordSchema.safeParse(data);
    if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid details.");
    if (parsed.data.newPassword !== parsed.data.confirmPassword) {
      throw new Error("New passwords do not match.");
    }
    return parsed.data;
  })
  .handler(async ({ data }) => {
    const customerId = await requireCustomerId();
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    const row = await DB.prepare(`SELECT password_hash FROM customers WHERE id = ?1`)
      .bind(customerId)
      .first<{ password_hash: string }>();
    if (!row) throw new Error("Account not found.");

    const valid = await verifyPassword(data.currentPassword, row.password_hash);
    if (!valid) throw new Error("Current password is incorrect.");

    const passwordHash = await hashPassword(data.newPassword);
    await DB.prepare(`UPDATE customers SET password_hash = ?1, updated_at = datetime('now') WHERE id = ?2`)
      .bind(passwordHash, customerId)
      .run();

    return { ok: true as const };
  });

// ---------------------------------------------------------------------------
// Orders
// ---------------------------------------------------------------------------
export interface MyOrderSummary {
  orderNumber: string;
  createdAt: string;
  totalCents: number;
  paymentStatus: string;
  fulfillmentStatus: string;
  itemCount: number;
}

export const listMyOrders = createServerFn({ method: "GET" }).handler(async () => {
  const customerId = await requireCustomerId();
  const { DB } = bindings();
  if (!DB) return { orders: [] as MyOrderSummary[] };

  const { results } = await DB.prepare(
    `SELECT o.order_number as orderNumber, o.created_at as createdAt, o.total_cents as totalCents,
            o.payment_status as paymentStatus, o.fulfillment_status as fulfillmentStatus,
            (SELECT COUNT(*) FROM order_items WHERE order_id = o.id) as itemCount
     FROM orders o WHERE o.customer_id = ?1 ORDER BY o.created_at DESC`,
  )
    .bind(customerId)
    .all<MyOrderSummary>();

  return { orders: results };
});

export interface MyOrderDetail {
  orderNumber: string;
  createdAt: string;
  fulfillmentMethod: "delivery" | "self_collection";
  collectionOutlet: string | null;
  deliveryRecipientName: string | null;
  deliveryStreetAddress: string | null;
  deliveryUnitNumber: string | null;
  deliveryPostalCode: string | null;
  subtotalCents: number;
  discountCents: number;
  deliveryFeeCents: number;
  totalCents: number;
  paymentStatus: string;
  fulfillmentStatus: string;
  trackingCarrier: string | null;
  trackingNumber: string | null;
}

export const getMyOrderDetail = createServerFn({ method: "GET" })
  .validator(z.object({ orderNumber: z.string() }))
  .handler(async ({ data }) => {
    const customerId = await requireCustomerId();
    const { DB } = bindings();
    if (!DB) throw new Error("Not available.");

    const order = await DB.prepare(
      `SELECT order_number as orderNumber, created_at as createdAt, fulfillment_method as fulfillmentMethod,
              collection_outlet as collectionOutlet, delivery_recipient_name as deliveryRecipientName,
              delivery_street_address as deliveryStreetAddress, delivery_unit_number as deliveryUnitNumber,
              delivery_postal_code as deliveryPostalCode, subtotal_cents as subtotalCents,
              discount_cents as discountCents, delivery_fee_cents as deliveryFeeCents, total_cents as totalCents,
              payment_status as paymentStatus, fulfillment_status as fulfillmentStatus,
              tracking_carrier as trackingCarrier, tracking_number as trackingNumber
       FROM orders WHERE order_number = ?1 AND customer_id = ?2`,
    )
      .bind(data.orderNumber, customerId)
      .first<MyOrderDetail>();
    if (!order) throw new Error("Order not found.");

    const { results: items } = await DB.prepare(
      `SELECT product_name as productName, unit_price_cents as unitPriceCents, quantity
       FROM order_items WHERE order_id = (SELECT id FROM orders WHERE order_number = ?1)`,
    )
      .bind(data.orderNumber)
      .all<{ productName: string; unitPriceCents: number; quantity: number }>();

    return { order, items };
  });

// ---------------------------------------------------------------------------
// Saved addresses
// ---------------------------------------------------------------------------
export interface AddressRow {
  id: number;
  label: string | null;
  recipientName: string;
  phone: string;
  streetAddress: string;
  unitNumber: string | null;
  postalCode: string;
  deliveryInstructions: string | null;
  isDefault: boolean;
}

export const listAddresses = createServerFn({ method: "GET" }).handler(async () => {
  const customerId = await requireCustomerId();
  const { DB } = bindings();
  if (!DB) return { addresses: [] as AddressRow[] };

  const { results } = await DB.prepare(
    `SELECT id, label, recipient_name as recipientName, phone, street_address as streetAddress,
            unit_number as unitNumber, postal_code as postalCode, delivery_instructions as deliveryInstructions,
            is_default as isDefault
     FROM customer_addresses WHERE customer_id = ?1 ORDER BY is_default DESC, created_at DESC`,
  )
    .bind(customerId)
    .all<Omit<AddressRow, "isDefault"> & { isDefault: number }>();

  return { addresses: results.map((row) => ({ ...row, isDefault: !!row.isDefault })) };
});

const addressSchema = z.object({
  label: z.string().trim().max(40).optional(),
  recipientName: z.string().trim().min(1, "Please enter a recipient name.").max(100),
  phone: z.string().trim().min(6, "Please enter a valid contact number.").max(30),
  streetAddress: z.string().trim().min(1, "Please enter a street address.").max(200),
  unitNumber: z.string().trim().max(40).optional(),
  postalCode: z.string().trim().min(1, "Please enter a postal code.").max(20),
  deliveryInstructions: z.string().trim().max(300).optional(),
  isDefault: z.boolean().optional().default(false),
});

export const addAddress = createServerFn({ method: "POST" })
  .validator(addressSchema)
  .handler(async ({ data }) => {
    const customerId = await requireCustomerId();
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    if (data.isDefault) {
      await DB.prepare(`UPDATE customer_addresses SET is_default = 0 WHERE customer_id = ?1`)
        .bind(customerId)
        .run();
    }

    await DB.prepare(
      `INSERT INTO customer_addresses
         (customer_id, label, recipient_name, phone, street_address, unit_number, postal_code, delivery_instructions, is_default)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9)`,
    )
      .bind(
        customerId,
        data.label ?? null,
        data.recipientName,
        data.phone,
        data.streetAddress,
        data.unitNumber ?? null,
        data.postalCode,
        data.deliveryInstructions ?? null,
        data.isDefault ? 1 : 0,
      )
      .run();

    return { ok: true as const };
  });

export const updateAddress = createServerFn({ method: "POST" })
  .validator(addressSchema.extend({ id: z.number() }))
  .handler(async ({ data }) => {
    const customerId = await requireCustomerId();
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    const existing = await DB.prepare(`SELECT id FROM customer_addresses WHERE id = ?1 AND customer_id = ?2`)
      .bind(data.id, customerId)
      .first();
    if (!existing) throw new Error("Address not found.");

    if (data.isDefault) {
      await DB.prepare(`UPDATE customer_addresses SET is_default = 0 WHERE customer_id = ?1`)
        .bind(customerId)
        .run();
    }

    await DB.prepare(
      `UPDATE customer_addresses SET label = ?1, recipient_name = ?2, phone = ?3, street_address = ?4,
         unit_number = ?5, postal_code = ?6, delivery_instructions = ?7, is_default = ?8
       WHERE id = ?9 AND customer_id = ?10`,
    )
      .bind(
        data.label ?? null,
        data.recipientName,
        data.phone,
        data.streetAddress,
        data.unitNumber ?? null,
        data.postalCode,
        data.deliveryInstructions ?? null,
        data.isDefault ? 1 : 0,
        data.id,
        customerId,
      )
      .run();

    return { ok: true as const };
  });

export const deleteAddress = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number() }))
  .handler(async ({ data }) => {
    const customerId = await requireCustomerId();
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    await DB.prepare(`DELETE FROM customer_addresses WHERE id = ?1 AND customer_id = ?2`)
      .bind(data.id, customerId)
      .run();

    return { ok: true as const };
  });

export const setDefaultAddress = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.number() }))
  .handler(async ({ data }) => {
    const customerId = await requireCustomerId();
    const { DB } = bindings();
    if (!DB) throw new Error("Account storage is not available right now.");

    const existing = await DB.prepare(`SELECT id FROM customer_addresses WHERE id = ?1 AND customer_id = ?2`)
      .bind(data.id, customerId)
      .first();
    if (!existing) throw new Error("Address not found.");

    await DB.prepare(`UPDATE customer_addresses SET is_default = 0 WHERE customer_id = ?1`)
      .bind(customerId)
      .run();
    await DB.prepare(`UPDATE customer_addresses SET is_default = 1 WHERE id = ?1`).bind(data.id).run();

    return { ok: true as const };
  });
