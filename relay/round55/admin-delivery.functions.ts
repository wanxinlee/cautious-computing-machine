import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

import { bindings } from "../bindings.server";
import { getCurrentAdmin } from "../auth.server";

async function requireAdmin(): Promise<void> {
  const admin = await getCurrentAdmin();
  if (!admin) throw new Error("Please log in to the admin dashboard to continue.");
}

export interface AdminDeliverySettings {
  deliveryEnabled: boolean;
  deliveryFeeCents: number;
  freeDeliveryThresholdCents: number | null;
  selfCollectionEnabled: boolean;
}

export const getDeliverySettingsAdmin = createServerFn({ method: "GET" }).handler(
  async (): Promise<AdminDeliverySettings> => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) {
      return { deliveryEnabled: false, deliveryFeeCents: 0, freeDeliveryThresholdCents: null, selfCollectionEnabled: true };
    }

    const row = await DB.prepare(
      `SELECT delivery_enabled as deliveryEnabled, delivery_fee_cents as deliveryFeeCents,
              free_delivery_threshold_cents as freeDeliveryThresholdCents, self_collection_enabled as selfCollectionEnabled
       FROM delivery_settings WHERE id = 1`,
    ).first<{
      deliveryEnabled: number;
      deliveryFeeCents: number;
      freeDeliveryThresholdCents: number | null;
      selfCollectionEnabled: number;
    }>();

    if (!row) {
      return { deliveryEnabled: false, deliveryFeeCents: 0, freeDeliveryThresholdCents: null, selfCollectionEnabled: true };
    }

    return {
      deliveryEnabled: !!row.deliveryEnabled,
      deliveryFeeCents: row.deliveryFeeCents,
      freeDeliveryThresholdCents: row.freeDeliveryThresholdCents,
      selfCollectionEnabled: !!row.selfCollectionEnabled,
    };
  },
);

const updateDeliverySettingsSchema = z.object({
  deliveryEnabled: z.boolean(),
  deliveryFeeCents: z.number().int().min(0),
  freeDeliveryThresholdCents: z.number().int().min(0).optional().nullable(),
  selfCollectionEnabled: z.boolean(),
});

export const updateDeliverySettings = createServerFn({ method: "POST" })
  .validator(updateDeliverySettingsSchema)
  .handler(async ({ data }) => {
    await requireAdmin();
    const { DB } = bindings();
    if (!DB) throw new Error("Settings storage is not available right now.");

    await DB.prepare(
      `UPDATE delivery_settings SET delivery_enabled = ?1, delivery_fee_cents = ?2, free_delivery_threshold_cents = ?3,
         self_collection_enabled = ?4, updated_at = datetime('now')
       WHERE id = 1`,
    )
      .bind(
        data.deliveryEnabled ? 1 : 0,
        data.deliveryFeeCents,
        data.freeDeliveryThresholdCents ?? null,
        data.selfCollectionEnabled ? 1 : 0,
      )
      .run();

    return { ok: true as const };
  });
