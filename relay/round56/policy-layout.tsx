import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";

export function PolicyLayout({
  title,
  lastUpdated,
  children,
}: {
  title: string;
  lastUpdated: string;
  children: ReactNode;
}) {
  return (
    <>
      <SiteNav />
      <main className="bg-ivory">
        <div className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-24">
          <Link to="/" className="text-xs text-copper hover:underline">
            &larr; Back to Home
          </Link>
          <h1 className="mt-4 font-display text-3xl text-cocoa md:text-4xl">{title}</h1>
          <p className="mt-2 text-xs text-taupe">Last updated: {lastUpdated}</p>
          <div className="prose-policy mt-10 space-y-6 text-sm leading-relaxed text-espresso/90 md:text-base">
            {children}
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}

export function PolicySection({ heading, children }: { heading: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-display text-xl text-cocoa">{heading}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}

export const COMPANY_LEGAL_NAME = "The Beauty Ritual Studio Pte Ltd";
export const COMPANY_UEN = "202217040Z";
export const COMPANY_CONTACT_EMAIL = "hello@thebeautyritual.sg";
