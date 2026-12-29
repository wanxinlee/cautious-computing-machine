import { useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { resetPassword } from "@/lib/api/auth.functions";

export const Route = createFileRoute("/reset-password")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  head: () => ({
    meta: [{ title: "Reset Password | The Beauty Ritual" }],
  }),
  component: ResetPasswordPage,
});

const FIELD_CLASS =
  "w-full rounded-xl border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso placeholder:text-taupe/70 outline-none transition-colors focus:border-copper";

function ResetPasswordPage() {
  const navigate = useNavigate();
  const { token } = useSearch({ from: "/reset-password" });
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const formData = new FormData(event.currentTarget);
    setStatus("submitting");
    setErrorMessage(null);
    try {
      await resetPassword({
        data: {
          token,
          password: String(formData.get("password") || ""),
          confirmPassword: String(formData.get("confirmPassword") || ""),
        },
      });
      setStatus("success");
      setTimeout(() => navigate({ to: "/account" }), 1500);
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
            Reset Password
          </h1>

          <div className="mt-8 rounded-2xl border border-blush bg-cream p-6 md:p-8">
            {!token ? (
              <p className="text-center text-sm leading-relaxed text-espresso/90">
                This reset link is missing a token. Please request a new one from the{" "}
                <Link to="/forgot-password" className="font-medium text-copper hover:underline">
                  forgot password
                </Link>{" "}
                page.
              </p>
            ) : status === "success" ? (
              <p className="text-center text-sm leading-relaxed text-espresso/90">
                Your password has been reset. Taking you to your account…
              </p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div>
                  <label htmlFor="reset-password" className="mb-1.5 block text-xs font-medium text-taupe">
                    New Password
                  </label>
                  <input
                    id="reset-password"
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
                  <label
                    htmlFor="reset-confirm-password"
                    className="mb-1.5 block text-xs font-medium text-taupe"
                  >
                    Confirm New Password
                  </label>
                  <input
                    id="reset-confirm-password"
                    name="confirmPassword"
                    type="password"
                    required
                    minLength={8}
                    maxLength={100}
                    placeholder="Re-enter your new password"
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
                  {status === "submitting" ? "Resetting…" : "Reset Password"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
