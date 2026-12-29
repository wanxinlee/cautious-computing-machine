import { createFileRoute } from "@tanstack/react-router";

import { PolicyLayout, PolicySection, COMPANY_LEGAL_NAME, COMPANY_CONTACT_EMAIL } from "@/components/site/policy-layout";

export const Route = createFileRoute("/returns")({
  head: () => ({
    meta: [
      { title: "Returns & Refund Policy | The Beauty Ritual" },
      { name: "description", content: "The Beauty Ritual's returns and refund policy for products purchased through our online shop." },
    ],
  }),
  component: ReturnsPolicyPage,
});

function ReturnsPolicyPage() {
  return (
    <PolicyLayout title="Returns & Refund Policy" lastUpdated="29 December 2026">
      <PolicySection heading="1. All Sales Are Final">
        <p>
          {COMPANY_LEGAL_NAME} does not accept returns or exchanges, and does not offer refunds, for change of mind,
          incorrect selection, or any other reason once an order has been placed and payment has been confirmed.
          Please review your order carefully — including product, quantity and delivery details — before completing
          checkout.
        </p>
      </PolicySection>

      <PolicySection heading="2. Damaged, Defective or Incorrect Items">
        <p>
          If an item you receive is genuinely damaged, defective, or different from what you ordered, please contact
          us at{" "}
          <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="text-copper hover:underline">
            {COMPANY_CONTACT_EMAIL}
          </a>{" "}
          within 7 days of receiving your order, together with your order number and photos of the item. We will
          review each case individually.
        </p>
      </PolicySection>

      <PolicySection heading="3. Refund Method">
        <p>
          Where a refund is approved under section 2 above, it will be issued to your original payment method via
          our payment processor, Stripe. Please allow up to 10 business days for the refund to reflect, depending on
          your bank or card issuer.
        </p>
      </PolicySection>

      <PolicySection heading="4. Statutory Rights">
        <p>
          Nothing in this policy affects any statutory rights you may have under Singapore law that cannot be
          excluded or limited by agreement.
        </p>
      </PolicySection>

      <PolicySection heading="5. Contact Us">
        <p>
          If you have any questions about this policy, please contact us at{" "}
          <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="text-copper hover:underline">
            {COMPANY_CONTACT_EMAIL}
          </a>
          .
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
