import { useEffect, useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { getSessionCustomer, logoutCustomer } from "@/lib/api/auth.functions";

export const Route = createFileRoute("/account")({
  head: () => ({
    meta: [{ title: "My Account | The Beauty Ritual" }],
  }),
  component: AccountPage,
});

type SessionCustomer = {
  id: number;
  email: string;
  firstName: string;
  lastName: string;
  phone: string;
  emailVerified: boolean;
};

function AccountPage() {
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<SessionCustomer | null | "loading">("loading");

  useEffect(() => {
    getSessionCustomer()
      .then((result) => {
        if (!result.customer) {
          navigate({ to: "/login", search: { redirect: "/account" } });
          return;
        }
        setCustomer(result.customer);
      })
      .catch(() => navigate({ to: "/login", search: { redirect: "/account" } }));
  }, [navigate]);

  async function handleLogout() {
    await logoutCustomer();
    navigate({ to: "/login" });
  }

  return (
    <>
      <SiteNav />
      <main className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-3xl px-5">
          {customer === "loading" || !customer ? (
            <p className="text-center text-sm text-taupe">Loading your account…</p>
          ) : (
            <>
              <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">My Account</p>
              <h1 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
                Welcome back, {customer.firstName}.
              </h1>

              {!customer.emailVerified ? (
                <p className="mt-4 rounded-xl border border-blush bg-cream px-4 py-3 text-xs text-espresso/90">
                  Please verify your email address — check your inbox for a verification link.
                </p>
              ) : null}

              <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
                <Link
                  to="/shop"
                  className="rounded-2xl border border-blush bg-cream p-6 transition-colors hover:border-copper"
                >
                  <p className="font-display text-lg text-cocoa">My Orders</p>
                  <p className="mt-1 text-xs text-taupe">View your order history and tracking.</p>
                </Link>
                <div className="rounded-2xl border border-blush bg-cream p-6">
                  <p className="font-display text-lg text-cocoa">My Profile</p>
                  <p className="mt-1 text-xs text-taupe">
                    {customer.email} &middot; {customer.phone}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-8 rounded-full border border-blush px-6 py-2.5 text-sm font-medium text-espresso transition-colors hover:border-copper hover:text-copper"
              >
                Log Out
              </button>
            </>
          )}
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
