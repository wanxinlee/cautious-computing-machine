import { useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { requestPasswordReset } from "@/lib/api/auth.functions";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({
    meta: [{ title: "Forgot Password | The Beauty Ritual" }],
  }),
  component: ForgotPasswordPage,
});

const FIELD_CLASS =
  "w-full rounded-xl border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso placeholder:text-taupe/70 outline-none transition-colors focus:border-copper";

function ForgotPasswordPage() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const formData = new FormData(event.currentTarget);
    setStatus("submitting");
    setErrorMessage(null);
    try {
      await requestPasswordReset({ data: { email: String(formData.get("email") || "") } });
      setStatus("success");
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
            Account Recovery
          </p>
          <h1 className="mt-3 text-center font-display text-3xl text-cocoa md:text-4xl">
            Forgot Password
          </h1>

          <div className="mt-8 rounded-2xl border border-blush bg-cream p-6 md:p-8">
            {status === "success" ? (
              <p className="text-center text-sm leading-relaxed text-espresso/90">
                If an account exists for that email address, we&rsquo;ve sent a link to reset your
                password. Please check your inbox.
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <p className="text-sm leading-relaxed text-espresso/90">
                  Enter the email address linked to your account and we&rsquo;ll send you a link to reset
                  your password.
                </p>
                <div>
                  <label htmlFor="forgot-email" className="mb-1.5 block text-xs font-medium text-taupe">
                    Email Address
                  </label>
                  <input
                    id="forgot-email"
                    name="email"
                    type="email"
                    required
                    maxLength={160}
                    placeholder="you@example.com"
                    className={FIELD_CLASS}
                  />
                </div>

                {status === "error" && errorMessage ? (
                  <p className="text-xs text-copper">{errorMessage}</p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md transition-shadow duration-300 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? "Sending…" : "Send Reset Link"}
                </button>
              </form>
            )}
          </div>

          <p className="mt-5 text-center text-xs text-taupe">
            Remembered your password?{" "}
            <Link to="/login" className="font-medium text-copper hover:underline">
              Log in
            </Link>
          </p>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
