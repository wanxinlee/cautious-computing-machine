import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { Reveal } from "./cta-buttons";
import { submitContactForm } from "@/lib/api/contact.functions";

type Status = "idle" | "submitting" | "success" | "error";

const FIELD_CLASS =
  "w-full rounded-xl border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso placeholder:text-taupe/70 outline-none transition-colors focus:border-copper";

export function ContactFormSection() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const renderedAt = useRef(Date.now());

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    setStatus("submitting");
    setErrorMessage(null);

    try {
      await submitContactForm({
        data: {
          name: String(formData.get("name") || ""),
          email: String(formData.get("email") || ""),
          phone: String(formData.get("phone") || ""),
          message: String(formData.get("message") || ""),
          website: String(formData.get("website") || ""),
          renderedAt: renderedAt.current,
        },
      });
      setStatus("success");
      form.reset();
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong. Please try again.",
      );
    }
  }

  return (
    <section id="contact-us" className="bg-ivory py-14 md:py-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 md:grid-cols-2 md:gap-14 md:px-8">
        <Reveal>
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Get In Touch
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.05] text-cocoa md:text-4xl">
            Let&rsquo;s connect.
          </h2>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-espresso/90">
            Whether you have a question, a business enquiry or a collaboration
            opportunity, we&rsquo;d love to hear from you.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          {status === "success" ? (
            <div className="flex h-full min-h-[280px] flex-col items-center justify-center rounded-2xl border border-blush bg-cream px-6 py-10 text-center">
              <svg
                viewBox="0 0 24 24"
                className="h-9 w-9 text-copper"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.6}
                aria-hidden
              >
                <circle cx="12" cy="12" r="9.5" />
                <path d="M8 12.3l2.6 2.6L16.2 9" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-espresso/90">
                Thank you for reaching out. We&rsquo;ll be in touch with you soon.
              </p>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="space-y-3.5 rounded-2xl border border-blush bg-cream p-6 md:p-7"
            >
              {/* Honeypot: hidden from real visitors, left blank by them */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />

              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-taupe">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={120}
                  placeholder="Your name"
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-taupe">
                  Email Address
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  placeholder="you@example.com"
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-medium text-taupe">
                  Mobile Number
                </label>
                <input
                  id="contact-phone"
                  name="phone"
                  type="tel"
                  required
                  maxLength={30}
                  placeholder="+65 1234 5678"
                  className={FIELD_CLASS}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-taupe">
                  How can we help you?
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={3}
                  maxLength={2000}
                  placeholder="Tell us a little about your enquiry"
                  className={FIELD_CLASS + " resize-none"}
                />
              </div>

              {status === "error" && errorMessage ? (
                <p className="text-xs text-copper">{errorMessage}</p>
              ) : null}

              <button
                type="submit"
                disabled={status === "submitting"}
                className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-[0_10px_28px_-14px_rgba(91,57,43,0.6)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(91,57,43,0.7)] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {status === "submitting" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </section>
  );
}
