import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";

import { adminSetupStatus, createFirstAdmin, adminLogin, getSessionAdmin } from "@/lib/api/admin-auth.functions";

export const Route = createFileRoute("/admin/login")({
  head: () => ({ meta: [{ title: "Admin Login | The Beauty Ritual" }] }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [needsSetup, setNeedsSetup] = useState<boolean | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    getSessionAdmin().then((res) => {
      if (res.admin) navigate({ to: "/admin" });
    });
    adminSetupStatus().then((res) => setNeedsSetup(res.needsSetup));
  }, [navigate]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      if (needsSetup) {
        await createFirstAdmin({ data: { email, password, confirmPassword } });
      } else {
        await adminLogin({ data: { email, password } });
      }
      navigate({ to: "/admin" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not sign in.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-ivory px-5 py-16">
      <div className="w-full max-w-sm rounded-2xl border border-blush bg-cream p-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">The Beauty Ritual</p>
        <h1 className="mt-2 font-display text-2xl text-cocoa">
          {needsSetup ? "Create Admin Account" : "Admin Login"}
        </h1>
        {needsSetup ? (
          <p className="mt-2 text-xs text-taupe">
            No admin account exists yet. Create the first one to manage this website.
          </p>
        ) : null}

        {needsSetup === null ? (
          <p className="mt-6 text-sm text-taupe">Loading…</p>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-3">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-lg border border-blush bg-ivory px-3 py-2.5 text-sm text-espresso"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full rounded-lg border border-blush bg-ivory px-3 py-2.5 text-sm text-espresso"
            />
            {needsSetup ? (
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm password"
                className="w-full rounded-lg border border-blush bg-ivory px-3 py-2.5 text-sm text-espresso"
              />
            ) : null}
            {error ? <p className="text-xs text-copper">{error}</p> : null}
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-2.5 text-sm font-semibold tracking-wide text-ivory shadow-md hover:shadow-lg disabled:opacity-60"
            >
              {submitting ? "Please wait…" : needsSetup ? "Create Account" : "Log In"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
