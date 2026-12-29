import { useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { registerCustomer } from "@/lib/api/auth.functions";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [{ title: "Create an Account | The Beauty Ritual" }],
  }),
  component: RegisterPage,
});

const FIELD_CLASS =
  "w-full rounded-xl border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso placeholder:text-taupe/70 outline-none transition-colors focus:border-copper";

function RegisterPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const formData = new FormData(event.currentTarget);
    setStatus("submitting");
    setErrorMessage(null);
    try {
      await registerCustomer({
        data: {
          firstName: String(formData.get("firstName") || ""),
          lastName: String(formData.get("lastName") || ""),
          email: String(formData.get("email") || ""),
          phone: String(formData.get("phone") || ""),
          password: String(formData.get("password") || ""),
          confirmPassword: String(formData.get("confirmPassword") || ""),
          agreeToTerms: formData.get("agreeToTerms") === "on",
          marketingConsent: formData.get("marketingConsent") === "on",
        },
      });
      navigate({ to: "/account" });
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <SiteNav />
      <main className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-md px-5">
          <p className="text-center text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Join Us
          </p>
          <h1 className="mt-3 text-center font-display text-3xl text-cocoa md:text-4xl">
            Create an Account
          </h1>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-3.5 rounded-2xl border border-blush bg-cream p-6 md:p-8"
          >
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="reg-first-name" className="mb-1.5 block text-xs font-medium text-taupe">
                  First Name
                </label>
                <input
                  id="reg-first-name"
                  name="firstName"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="Jane"
                  className={FIELD_CLASS}
                />
              </div>
              <div>
                <label htmlFor="reg-last-name" className="mb-1.5 block text-xs font-medium text-taupe">
                  Last Name
                </label>
                <input
                  id="reg-last-name"
                  name="lastName"
                  type="text"
                  required
                  maxLength={80}
                  placeholder="Tan"
                  className={FIELD_CLASS}
                />
              </div>
            </div>

            <div>
              <label htmlFor="reg-email" className="mb-1.5 block text-xs font-medium text-taupe">
                Email Address
              </label>
              <input
                id="reg-email"
                name="email"
                type="email"
                required
                maxLength={160}
                placeholder="you@example.com"
                className={FIELD_CLASS}
              />
            </div>

            <div>
              <label htmlFor="reg-phone" className="mb-1.5 block text-xs font-medium text-taupe">
                Mobile Number
              </label>
              <input
                id="reg-phone"
                name="phone"
                type="tel"
                required
                maxLength={30}
                placeholder="+65 1234 5678"
                className={FIELD_CLASS}
              />
            </div>

            <div>
              <label htmlFor="reg-password" className="mb-1.5 block text-xs font-medium text-taupe">
                Password
              </label>
              <input
                id="reg-password"
                name="password"
                type="password"
                required
                minLength={8}
                maxLength={100}
                placeholder="At least 8 characters"
                className={FIELD_CLASS}
              />
            </div>

            <div>
              <label htmlFor="reg-confirm-password" className="mb-1.5 block text-xs font-medium text-taupe">
                Confirm Password
              </label>
              <input
                id="reg-confirm-password"
                name="confirmPassword"
                type="password"
                required
                minLength={8}
                maxLength={100}
                placeholder="Re-enter your password"
                className={FIELD_CLASS}
              />
            </div>

            <div className="space-y-2 pt-1 text-xs text-taupe">
              <label className="flex items-start gap-2">
                <input
                  type="checkbox"
                  name="agreeToTerms"
                  required
                  className="mt-0.5 h-3.5 w-3.5 accent-copper"
                />
                <span>
                  I agree to the{" "}
                  <Link to="/terms" className="font-medium text-copper hover:underline">
                    Terms &amp; Conditions
                  </Link>{" "}
                  and{" "}
                  <Link to="/privacy" className="font-medium text-copper hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </span>
              </label>
              <label className="flex items-start gap-2">
                <input type="checkbox" name="marketingConsent" className="mt-0.5 h-3.5 w-3.5 accent-copper" />
                <span>Send me promotions and updates from The Beauty Ritual.</span>
              </label>
            </div>

            {status === "error" && errorMessage ? <p className="text-xs text-copper">{errorMessage}</p> : null}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md transition-shadow duration-300 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? "Creating account…" : "Create an Account"}
            </button>

            <p className="pt-1 text-center text-xs text-taupe">
              Already have an account?{" "}
              <Link to="/login" className="font-medium text-copper hover:underline">
                Log in
              </Link>
            </p>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
