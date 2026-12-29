import { createFileRoute } from "@tanstack/react-router";

import { PolicyLayout, PolicySection, COMPANY_LEGAL_NAME, COMPANY_UEN, COMPANY_CONTACT_EMAIL } from "@/components/site/policy-layout";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy | The Beauty Ritual" },
      { name: "description", content: "How The Beauty Ritual collects, uses and protects your personal data, in line with Singapore's Personal Data Protection Act (PDPA)." },
    ],
  }),
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <PolicyLayout title="Privacy Policy" lastUpdated="29 December 2026">
      <p>
        {COMPANY_LEGAL_NAME} (UEN {COMPANY_UEN}), trading as The Beauty Ritual ("we", "us", "our"), is committed to
        protecting your personal data in accordance with Singapore's Personal Data Protection Act 2012 ("PDPA"). This
        Privacy Policy explains what personal data we collect, how we use it, and the choices and rights available to
        you.
      </p>

      <PolicySection heading="1. Personal Data We Collect">
        <p>Depending on how you interact with our website and salon, we may collect:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Contact details: name, email address, phone number and mailing/delivery address.</li>
          <li>Account information: email and password (stored as a secure hash, never in plain text).</li>
          <li>Order information: products purchased, order value, delivery or self-collection preference.</li>
          <li>Appointment information submitted through our Fresha booking platform.</li>
          <li>Payment confirmation data from our payment processor (we never receive or store your full card number).</li>
        </ul>
      </PolicySection>

      <PolicySection heading="2. How We Use Your Personal Data">
        <p>We use your personal data to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Create and manage your customer account.</li>
          <li>Process and fulfil orders, including delivery or self-collection, and send order-related notifications.</li>
          <li>Respond to enquiries and provide customer support.</li>
          <li>Send you marketing communications, only where you have given consent, and you may withdraw this consent at any time.</li>
          <li>Improve our website, products and services.</li>
          <li>Comply with our legal and regulatory obligations.</li>
        </ul>
      </PolicySection>

      <PolicySection heading="3. Disclosure of Personal Data">
        <p>
          We do not sell your personal data. We share personal data only with service providers who process it on
          our behalf and under appropriate safeguards, such as our payment processor (to process payments) and our
          transactional email provider (to deliver order and account notifications). These providers are only given
          the data necessary to perform their service.
        </p>
      </PolicySection>

      <PolicySection heading="4. Data Security">
        <p>
          We take reasonable technical and administrative measures to protect your personal data against unauthorised
          access, collection, use, disclosure or similar risks, including password hashing, encrypted connections
          (HTTPS) and restricted access to customer data. We never store your card details directly on our systems —
          all payment processing is handled by our PCI-compliant payment processor.
        </p>
      </PolicySection>

      <PolicySection heading="5. Data Retention">
        <p>
          We retain personal data only for as long as reasonably necessary to fulfil the purposes for which it was
          collected, or as required by law (for example, for accounting and tax purposes).
        </p>
      </PolicySection>

      <PolicySection heading="6. Your Rights">
        <p>Under the PDPA, you have the right to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>Request access to the personal data we hold about you.</li>
          <li>Request correction of inaccurate or incomplete personal data.</li>
          <li>Withdraw your consent to our collection, use or disclosure of your personal data, subject to legal or contractual restrictions.</li>
        </ul>
        <p>
          To exercise any of these rights, please contact us at{" "}
          <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="text-copper hover:underline">
            {COMPANY_CONTACT_EMAIL}
          </a>
          .
        </p>
      </PolicySection>

      <PolicySection heading="7. Cookies">
        <p>
          Our website uses essential cookies to keep you signed in and to remember items in your shopping bag. We do
          not use cookies for third-party advertising.
        </p>
      </PolicySection>

      <PolicySection heading="8. Changes to This Policy">
        <p>
          We may update this Privacy Policy from time to time. The "Last updated" date at the top of this page will
          reflect the most recent revision.
        </p>
      </PolicySection>

      <PolicySection heading="9. Contact Us">
        <p>
          If you have any questions about this Privacy Policy or how we handle your personal data, please contact us
          at{" "}
          <a href={`mailto:${COMPANY_CONTACT_EMAIL}`} className="text-copper hover:underline">
            {COMPANY_CONTACT_EMAIL}
          </a>
          .
        </p>
      </PolicySection>
    </PolicyLayout>
  );
}
