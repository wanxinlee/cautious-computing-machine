import { useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, Link, useNavigate, useSearch } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { loginCustomer } from "@/lib/api/auth.functions";

export const Route = createFileRoute("/login")({
  validateSearch: (search: Record<string, unknown>): { redirect?: string } => ({
    redirect: typeof search.redirect === "string" ? search.redirect : undefined,
  }),
  head: () => ({
    meta: [{ title: "Log In | The Beauty Ritual" }],
  }),
  component: LoginPage,
});

const FIELD_CLASS =
  "w-full rounded-xl border border-blush bg-ivory px-4 py-2.5 text-sm text-espresso placeholder:text-taupe/70 outline-none transition-colors focus:border-copper";

function LoginPage() {
  const navigate = useNavigate();
  const { redirect } = useSearch({ from: "/login" });
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;
    const formData = new FormData(event.currentTarget);
    setStatus("submitting");
    setErrorMessage(null);
    try {
      await loginCustomer({
        data: {
          email: String(formData.get("email") || ""),
          password: String(formData.get("password") || ""),
          remember: formData.get("remember") === "on",
        },
      });
      navigate({ to: redirect || "/account" });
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
            Welcome Back
          </p>
          <h1 className="mt-3 text-center font-display text-3xl text-cocoa md:text-4xl">Log In</h1>

          <form
            onSubmit={handleSubmit}
            className="mt-8 space-y-3.5 rounded-2xl border border-blush bg-cream p-6 md:p-8"
          >
            <div>
              <label htmlFor="login-email" className="mb-1.5 block text-xs font-medium text-taupe">
                Email Address
              </label>
              <input
                id="login-email"
                name="email"
                type="email"
                required
                maxLength={160}
                placeholder="you@example.com"
                className={FIELD_CLASS}
              />
            </div>

            <div>
              <label htmlFor="login-password" className="mb-1.5 block text-xs font-medium text-taupe">
                Password
              </label>
              <input
                id="login-password"
                name="password"
                type="password"
                required
                maxLength={100}
                placeholder="Your password"
                className={FIELD_CLASS}
              />
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <label className="flex items-center gap-2 text-taupe">
                <input type="checkbox" name="remember" className="h-3.5 w-3.5 accent-copper" />
                Remember me
              </label>
              <Link to="/forgot-password" className="font-medium text-copper hover:underline">
                Forgot password?
              </Link>
            </div>

            {status === "error" && errorMessage ? <p className="text-xs text-copper">{errorMessage}</p> : null}

            <button
              type="submit"
              disabled={status === "submitting"}
              className="flex w-full items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-3 text-sm font-semibold tracking-wide text-ivory shadow-md transition-shadow duration-300 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70"
            >
              {status === "submitting" ? "Logging in…" : "Log In"}
            </button>

            <p className="pt-1 text-center text-xs text-taupe">
              Don&rsquo;t have an account?{" "}
              <Link to="/register" className="font-medium text-copper hover:underline">
                Create one
              </Link>
            </p>
          </form>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
