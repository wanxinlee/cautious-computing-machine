import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

// Enquiries are sent to the salon's own inbox via Resend. Configure
// RESEND_API_KEY (required) as a secret in the website's settings, and
// optionally RESEND_FROM_EMAIL (defaults to an address on the salon's own
// domain below, which must be a Resend-verified sending domain).
const RECIPIENT_EMAIL = "hello@thebeautyritual.sg";
const DEFAULT_FROM_EMAIL = "The Beauty Ritual Website <hello@thebeautyritual.sg>";

// Honeypot ("website") must stay empty — real visitors never see or fill it.
// renderedAt is a client timestamp; a submission that arrives implausibly
// fast after the form rendered is treated as automated and silently dropped.
const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your full name.").max(120),
  email: z.string().trim().email("Please enter a valid email address.").max(160),
  phone: z.string().trim().min(6, "Please enter a valid mobile number.").max(30),
  message: z.string().trim().min(5, "Please tell us a little more.").max(2000),
  website: z.string().max(0).optional().or(z.literal("")),
  renderedAt: z.number(),
});

export const submitContactForm = createServerFn({ method: "POST" })
  .validator(contactSchema)
  .handler(async ({ data }) => {
    // Spam traps: filled honeypot, or submitted suspiciously fast (<1.2s).
    if (data.website || Date.now() - data.renderedAt < 1200) {
      return { ok: true as const };
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      throw new Error(
        "Email delivery isn't configured yet. Please reach us on WhatsApp in the meantime.",
      );
    }

    const fromAddress = process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL;

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [RECIPIENT_EMAIL],
        reply_to: data.email,
        subject: `New website enquiry from ${data.name}`,
        text: `Name: ${data.name}\nEmail: ${data.email}\nMobile: ${data.phone}\n\nMessage:\n${data.message}`,
      }),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      throw new Error(`Could not send your message (${response.status}). ${detail.slice(0, 200)}`.trim());
    }

    return { ok: true as const };
  });
