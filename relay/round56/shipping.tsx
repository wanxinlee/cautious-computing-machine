import { useEffect, useState } from "react";
import { createFileRoute } from "@tanstack/react-router";

import { PolicyLayout, PolicySection, COMPANY_CONTACT_EMAIL } from "@/components/site/policy-layout";
import { getDeliverySettings } from "@/lib/api/delivery.functions";
import { formatCents } from "@/lib/money";

export const Route = createFileRoute("/shipping")({
  head: () => ({
    meta: [
      { title: "Shipping & Delivery Policy | The Beauty Ritual" },
      { name: "description", content: "Delivery areas, fees, free delivery threshold and self-collection options for The Beauty Ritual's online shop." },
    ],
  }),
  component: ShippingPolicyPage,
});

function ShippingPolicyPage() {
  const [fee, setFee] = useState<string | null>(null);
  const [threshold, setThreshold] = useState<string | null>(null);

  useEffect(() => {
    getDeliverySettings().then((settings) => {
      setFee(formatCents(settings.deliveryFeeCents));
      setThreshold(settings.freeDeliveryThresholdCents != null ? formatCents(settings.freeDeliveryThresholdCents) : null);
    });
  }, []);

  return (
    <PolicyLayout title="Shipping & Delivery Policy" lastUpdated="29 December 2026">
      <PolicySection heading="1. Delivery Area">
        <p>We currently deliver to addresses within Singapore only.</p>
      </PolicySection>

      <PolicySection heading="2. Delivery Fees">
        <p>
          A flat delivery fee of <strong>{fee ?? "…"}</strong> applies to all deliveries within Singapore.
          {threshold ? (
            <>
              {" "}
              Orders of <strong>{threshold}</strong> and above qualify for free delivery.
            </>
          ) : null}{" "}
          Delivery fees and the free-delivery threshold are set by The Beauty Ritual and may be updated from time to
          time; the current rate is always shown at checkout before you pay.
        </p>
      </PolicySection>

      <PolicySection heading="3. Self-Collection">
        <p>
          If you would prefer not to pay a delivery fee, you may choose self-collection at no charge from either of
          our outlets:
        </p>
        <ul className="list-disc space-y-1 pl-5">
          <li>The Beauty Ritual — Ang Mo Kio</li>
          <li>The Beauty Ritual — Somerset</li>
        </ul>
        <p>You will receive a notification once your order is ready for collection.</p>
      </PolicySection>

      <PolicySection heading="4. Delivery Timeframe">
        <p>
          We aim to process and dispatch orders promptly, though exact delivery timeframes can vary depending on
          courier availability and order volume. You will receive a dispatch notification with tracking information
          (where available) once your order is on its way.
        </p>
      </PolicySection>

      <PolicySection heading="5. Order Tracking">
        <p>
          You can check the status of your order at any time by signing in to your account and viewing "My Orders",
          or by using the order lookup with your order number and email.
        </p>
      </PolicySection>

      <PolicySection heading="6. Delivery Issues">
        <p>
          If your order has not arrived within a reasonable time, or arrives damaged, please contact us at{" "}
          <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="text-copper hover:underline">
            {COMPANY_CONTACT_EMAIL}
          </a>{" "}
          with your order number so we can assist you.
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
