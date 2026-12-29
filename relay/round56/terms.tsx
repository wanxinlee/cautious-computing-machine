import { Link, createFileRoute } from "@tanstack/react-router";

import { PolicyLayout, PolicySection, COMPANY_LEGAL_NAME, COMPANY_UEN, COMPANY_CONTACT_EMAIL } from "@/components/site/policy-layout";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions | The Beauty Ritual" },
      { name: "description", content: "The terms and conditions governing purchases made on The Beauty Ritual's website." },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <PolicyLayout title="Terms & Conditions" lastUpdated="29 December 2026">
      <p>
        These Terms & Conditions govern your use of the thebeautyritual.sg website and any purchase made through it.
        The website is operated by {COMPANY_LEGAL_NAME} (UEN {COMPANY_UEN}), a company registered in Singapore. By
        placing an order with us, you agree to these Terms.
      </p>

      <PolicySection heading="1. Products & Pricing">
        <p>
          All prices are listed in Singapore Dollars (SGD). We do not charge Goods and Services Tax (GST) on our
          products. We reserve the right to change prices and product availability at any time without prior notice,
          though changes will not affect orders already confirmed.
        </p>
      </PolicySection>

      <PolicySection heading="2. Orders & Payment">
        <p>
          When you place an order, you are making an offer to purchase, which we accept once payment has been
          successfully processed. Payments are processed securely by Stripe. We never store your full card details
          on our systems.
        </p>
      </PolicySection>

      <PolicySection heading="3. Delivery & Self-Collection">
        <p>
          We offer delivery within Singapore and self-collection at our outlets. Delivery fees and free-delivery
          thresholds are set out in our{" "}
          <Link to="/shipping" className="text-copper hover:underline">
            Shipping & Delivery Policy
          </Link>
          , which may be updated from time to time.
        </p>
      </PolicySection>

      <PolicySection heading="4. Returns & Refunds">
        <p>
          Please review our{" "}
          <Link to="/returns" className="text-copper hover:underline">
            Returns & Refund Policy
          </Link>{" "}
          before placing an order. As a general policy, we do not accept returns or exchanges for change of mind.
        </p>
      </PolicySection>

      <PolicySection heading="5. Your Account">
        <p>
          You are responsible for maintaining the confidentiality of your account login details and for all activity
          that occurs under your account. Please notify us immediately of any unauthorised use of your account.
        </p>
      </PolicySection>

      <PolicySection heading="6. Intellectual Property">
        <p>
          All content on this website, including text, images, logos and graphics, is the property of{" "}
          {COMPANY_LEGAL_NAME} or its licensors and may not be reproduced without permission.
        </p>
      </PolicySection>

      <PolicySection heading="7. Limitation of Liability">
        <p>
          To the fullest extent permitted by law, {COMPANY_LEGAL_NAME} shall not be liable for any indirect,
          incidental or consequential damages arising from your use of this website or our products. Nothing in
          these Terms excludes or limits any liability that cannot be excluded or limited under Singapore law.
        </p>
      </PolicySection>

      <PolicySection heading="8. Governing Law">
        <p>These Terms are governed by the laws of the Republic of Singapore.</p>
      </PolicySection>

      <PolicySection heading="9. Changes to These Terms">
        <p>
          We may update these Terms from time to time. Continued use of our website after changes are posted
          constitutes your acceptance of the revised Terms.
        </p>
      </PolicySection>

      <PolicySection heading="10. Contact Us">
        <p>
          For any questions about these Terms, please contact us at{" "}
          <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="text-copper hover:underline">
            {COMPANY_CONTACT_EMAIL}
          </a>
          .
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
