import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { PricingTable } from "@/components/site/pricing-table";
import {
  LASH_PRICING_COLUMNS,
  LASH_PRICING_SECTIONS,
  LASH_STYLE_GALLERY,
} from "@/lib/lash-extensions-pricing";

export const Route = createFileRoute("/services/lash/lash-extensions")({
  head: () => ({
    meta: [
      { title: "Lash Extensions | The Beauty Ritual" },
      {
        name: "description",
        content:
          "Lash extension styles and pricing at The Beauty Ritual, Singapore, including Bronze, Silver and Gold member rates.",
      },
    ],
  }),
  component: LashExtensionsPage,
});

function LashExtensionsPage() {
  return (
    <main>
      <SiteNav />

      <section className="relative flex min-h-[60vh] items-end overflow-hidden bg-cocoa pt-24">
        <img
          src="/assets/services/lash.webp"
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa via-cocoa/60 to-cocoa/10" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
          <Link
            to="/services/lash"
            className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-ivory/80 hover:text-ivory"
          >
            &larr; All Lash Rituals
          </Link>
          <p className="text-xs font-semibold tracking-[0.18em] text-champagne uppercase">
            Lash
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-5xl leading-[1.04] text-ivory md:text-6xl">
            Lash Extensions
          </h1>
          <p className="mt-4 max-w-lg text-base leading-relaxed text-ivory/85">
            Classic and volume lash sets fitted to your natural lash line, applied
            one by one.
          </p>
          <div className="mt-8">
            <BookRitualButton label="Book Your Ritual" />
          </div>
        </div>
      </section>

      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">Find your style</h2>
            <p className="mt-4 text-base leading-relaxed text-espresso/90">
              Explore our range of lash designs, from soft and natural to bold and
              voluminous. Every style shown below is a real lash set created by our
              lash artists.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
            {LASH_STYLE_GALLERY.map((style, index) => (
              <Reveal key={style.name} delay={index * 0.04}>
                <div className="aspect-square overflow-hidden rounded-xl border border-blush bg-ivory">
                  <img
                    src={style.image}
                    alt={`${style.name} lash extensions`}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <p className="mt-3 text-center text-sm font-medium text-cocoa">
                  {style.name}
                </p>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1} className="mt-8 max-w-2xl">
            <p className="text-xs leading-relaxed text-taupe">
              Every lash set is customised to your natural lashes, eye shape and
              desired look. The final appearance and achievable volume may vary
              depending on your natural lash density, length and strength. Our
              lash artists will recommend a suitable design without compromising
              the health of your natural lashes.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">Price list</h2>
            <p className="mt-4 text-base leading-relaxed text-espresso/90">
              New Set is our standard rate. Bronze, Silver and Gold are member
              rates for{" "}
              <Link to="/membership" className="text-copper underline underline-offset-4">
                Credit Membership
              </Link>{" "}
              holders, applied automatically at checkout once your credits are
              linked to your profile.
            </p>
          </Reveal>

          <div className="mt-12">
            <PricingTable columns={LASH_PRICING_COLUMNS} sections={LASH_PRICING_SECTIONS} />
          </div>

          <Reveal delay={0.1} className="mt-12 rounded-2xl border border-blush bg-cream p-7">
            <p className="text-sm leading-relaxed text-espresso/90">
              Not a member yet? See how{" "}
              <Link to="/membership" className="text-copper underline underline-offset-4">
                Credit Membership
              </Link>{" "}
              tiers work and what else your credits unlock beyond lashes.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <h3 className="font-display text-2xl text-cocoa">You may also like</h3>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/services/lash/nunu-lash-lift"
              className="rounded-full border border-blush bg-ivory px-5 py-2.5 text-sm font-medium text-espresso transition-colors hover:border-copper hover:text-copper"
            >
              Nunu Lash Lift
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-espresso py-16 md:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 md:flex-row md:items-center md:px-8">
          <div>
            <h3 className="font-display text-3xl text-ivory">Ready to begin?</h3>
            <p className="mt-2 max-w-md text-sm text-ivory/75">
              Tell us which style caught your eye and we'll confirm a time that
              works for you.
            </p>
          </div>
          <BookRitualButton label="Book Your Ritual" />
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
