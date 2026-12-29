import { useEffect, useState } from "react";
import { createFileRoute, Link, useSearch } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { verifyEmailToken } from "@/lib/api/auth.functions";

export const Route = createFileRoute("/verify-email")({
  validateSearch: (search: Record<string, unknown>) => ({
    token: typeof search.token === "string" ? search.token : "",
  }),
  head: () => ({
    meta: [{ title: "Verify Email | The Beauty Ritual" }],
  }),
  component: VerifyEmailPage,
});

function VerifyEmailPage() {
  const { token } = useSearch({ from: "/verify-email" });
  const [status, setStatus] = useState<"checking" | "success" | "error">("checking");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!token) {
      setStatus("error");
      setErrorMessage("This verification link is missing a token.");
      return;
    }
    verifyEmailToken({ data: { token } })
      .then(() => setStatus("success"))
      .catch((error: unknown) => {
        setStatus("error");
        setErrorMessage(error instanceof Error ? error.message : "Something went wrong.");
      });
  }, [token]);

  return (
    <>
      <SiteNav />
      <main className="bg-ivory py-16 md:py-24">
        <div className="mx-auto max-w-md px-5">
          <p className="text-center text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Email Verification
          </p>
          <h1 className="mt-3 text-center font-display text-3xl text-cocoa md:text-4xl">
            Verify Your Email
          </h1>

          <div className="mt-8 rounded-2xl border border-blush bg-cream p-6 text-center md:p-8">
            {status === "checking" ? (
              <p className="text-sm leading-relaxed text-espresso/90">Verifying your email…</p>
            ) : status === "success" ? (
              <>
                <p className="text-sm leading-relaxed text-espresso/90">
                  Your email address has been verified. Thank you!
                </p>
                <Link
                  to="/account"
                  className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-2.5 text-sm font-semibold tracking-wide text-ivory shadow-md transition-shadow duration-300 hover:shadow-lg"
                >
                  Go to My Account
                </Link>
              </>
            ) : (
              <p className="text-sm leading-relaxed text-espresso/90">
                {errorMessage || "This verification link is invalid or has expired."}
              </p>
            )}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
