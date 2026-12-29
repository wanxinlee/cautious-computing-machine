import { createServerFn } from "@tanstack/react-start";

import { bindings } from "../bindings.server";

export interface DeliverySettingsView {
  deliveryEnabled: boolean;
  deliveryFeeCents: number;
  freeDeliveryThresholdCents: number | null;
  selfCollectionEnabled: boolean;
}

const DEFAULT_SETTINGS: DeliverySettingsView = {
  deliveryEnabled: false,
  deliveryFeeCents: 0,
  freeDeliveryThresholdCents: null,
  selfCollectionEnabled: true,
};

export const getDeliverySettings = createServerFn({ method: "GET" }).handler(
  async (): Promise<DeliverySettingsView> => {
    const { DB } = bindings();
    if (!DB) return DEFAULT_SETTINGS;

    const row = await DB.prepare(`SELECT * FROM delivery_settings WHERE id = 1`).first<{
      delivery_enabled: number;
      delivery_fee_cents: number;
      free_delivery_threshold_cents: number | null;
      self_collection_enabled: number;
    }>();

    if (!row) return DEFAULT_SETTINGS;

    return {
      deliveryEnabled: !!row.delivery_enabled,
      deliveryFeeCents: row.delivery_fee_cents,
      freeDeliveryThresholdCents: row.free_delivery_threshold_cents,
      selfCollectionEnabled: !!row.self_collection_enabled,
    };
  },
);
