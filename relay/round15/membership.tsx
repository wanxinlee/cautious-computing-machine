import { createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import {
  CreditsIcon,
  BirthdayIcon,
  ValidityIcon,
  ShareIcon,
  TwoOutletsIcon,
} from "@/components/site/membership-icons";
import { LOCATIONS } from "@/lib/locations-data";
import {
  MEMBERSHIP_HERO,
  MEMBERSHIP_TIERS_INTRO,
  MEMBERSHIP_TIER_DISPLAY,
  MEMBERSHIP_SERVICES_INTRO,
  MEMBERSHIP_SERVICE_TILES,
  MEMBERSHIP_SERVICES_NOTE,
  MEMBERSHIP_BENEFITS,
  MEMBERSHIP_TERMS,
  MEMBERSHIP_FAQS,
  MEMBERSHIP_FINAL_CTA,
} from "@/lib/membership-content";

export const Route = createFileRoute("/membership")({
  head: () => ({
    meta: [
      { title: "Credit Membership | The Beauty Ritual" },
      {
        name: "description",
        content:
          "The Beauty Ritual Credit Membership: Bronze, Silver and Gold tiers with everyday savings, birthday privileges and two years of credit validity.",
      },
    ],
  }),
  component: MembershipPage,
});

type MembershipTierDisplayTone = "bronze" | "silver" | "gold";

const TIER_BENEFIT_ICONS = [CreditsIcon, BirthdayIcon, ValidityIcon, ShareIcon, TwoOutletsIcon];

const TIER_HEADER_TONE: Record<MembershipTierDisplayTone, string> = {
  bronze: "bg-gradient-to-br from-blush via-champagne/70 to-bronze/60",
  silver: "bg-gradient-to-br from-ivory via-taupe/20 to-cream",
  gold: "bg-gradient-to-br from-champagne via-bronze/60 to-copper/40",
};

function whatsAppEnquiryLink() {
  const somerset = LOCATIONS[0];
  const message = encodeURIComponent(
    "Hi! I'd like to enquire about The Beauty Ritual's Credit Membership.",
  );
  return `https://wa.me/${somerset.phoneHref.replace("+", "")}?text=${message}`;
}

function MembershipPage() {
  return (
    <main>
      <SiteNav />

      {/* 1. Hero Banner */}
      <section className="relative flex min-h-[65vh] items-end overflow-hidden pt-24">
        <div className="absolute inset-0 bg-gradient-to-br from-blush/70 via-champagne/50 to-taupe/30" />
        <div className="absolute inset-6 rounded-2xl border-2 border-dashed border-copper/40 md:inset-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/35 to-transparent" />
        <span className="absolute top-6 right-6 rounded-full bg-ivory/90 px-4 py-1.5 text-xs font-semibold tracking-wide text-copper uppercase shadow md:top-8 md:right-8">
          Photo needed: membership card photography
        </span>
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-champagne uppercase">
            {MEMBERSHIP_HERO.eyebrow}
          </p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.04] text-ivory md:text-6xl">
            {MEMBERSHIP_HERO.title}
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/90">
            {MEMBERSHIP_HERO.description}
          </p>
          <p className="mt-3 text-sm text-ivory/70 italic">{MEMBERSHIP_HERO.supportingText}</p>
          <div className="mt-8">
            <a
              href="#tiers"
              className="inline-block rounded-full border border-ivory/60 px-7 py-3 text-sm font-semibold tracking-wide text-ivory transition-colors hover:bg-ivory hover:text-cocoa"
            >
              {MEMBERSHIP_HERO.ctaLabel}
            </a>
          </div>
        </div>
      </section>

      {/* 2. Membership Tiers */}
      <section id="tiers" className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {MEMBERSHIP_TIERS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {MEMBERSHIP_TIERS_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {MEMBERSHIP_TIERS_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
            {MEMBERSHIP_TIER_DISPLAY.map((tier, index) => (
              <Reveal
                key={tier.name}
                delay={index * 0.08}
                className={
                  "flex flex-col overflow-hidden rounded-2xl border bg-ivory shadow-sm " +
                  (tier.tone === "gold"
                    ? "border-copper/40 shadow-md"
                    : "border-blush")
                }
              >
                <div className={"px-7 py-8 text-center " + TIER_HEADER_TONE[tier.tone]}>
                  <p className="text-xs font-semibold tracking-[0.18em] text-espresso/70 uppercase">
                    The Beauty Ritual
                  </p>
                  <p className="mt-2 font-display text-2xl text-cocoa uppercase">{tier.name}</p>
                  <p className="mt-4 font-display text-4xl text-cocoa">{tier.creditValue}</p>
                  <p className="mt-1 text-xs tracking-wide text-espresso/70 uppercase">
                    Store Credits
                  </p>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-6 p-7">
                  <div className="text-center">
                    <p className="font-display text-5xl text-copper">{tier.discount}</p>
                    <p className="mt-1 text-sm text-taupe">Everyday savings</p>
                  </div>
                  <div className="space-y-4 border-t border-blush/60 pt-5 text-center">
                    <div>
                      <p className="font-display text-xl text-cocoa">{tier.birthday}</p>
                      <p className="mt-0.5 text-xs text-taupe">
                        Birthday privilege, one-time use
                      </p>
                    </div>
                    <div className="border-t border-blush/60 pt-4">
                      <p className="text-xs tracking-wide text-taupe uppercase">
                        {tier.validity} validity
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Membership Benefits & Applicable Services */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {MEMBERSHIP_SERVICES_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {MEMBERSHIP_SERVICES_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {MEMBERSHIP_SERVICES_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-5">
            {MEMBERSHIP_SERVICE_TILES.map((tile, index) => (
              <Reveal key={tile.name} delay={index * 0.04}>
                <div
                  className="overflow-hidden rounded-2xl bg-cream"
                  style={{ aspectRatio: "4 / 3" }}
                >
                  {tile.image ? (
                    <img
                      src={tile.image}
                      alt={tile.alt}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center border border-dashed border-copper/40 p-4 text-center">
                      <p className="text-xs font-semibold tracking-[0.1em] text-taupe uppercase">
                        Photo needed: {tile.name}
                      </p>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-center text-sm font-medium text-espresso">{tile.name}</p>
              </Reveal>
            ))}
          </div>

          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-taupe">
            {MEMBERSHIP_SERVICES_NOTE}
          </p>

          <Reveal delay={0.1} className="mt-16 grid grid-cols-2 gap-10 border-t border-blush pt-14 sm:grid-cols-3 lg:grid-cols-5">
            {MEMBERSHIP_BENEFITS.map((benefit, index) => {
              const Icon = TIER_BENEFIT_ICONS[index];
              return (
                <div key={benefit.key} className="text-center">
                  <div className="flex justify-center">
                    <Icon />
                  </div>
                  <h3 className="mt-4 font-display text-lg text-cocoa">{benefit.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">{benefit.copy}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* 4. Membership FAQs & Closing CTA */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">Good to Know</h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <FaqAccordion items={MEMBERSHIP_FAQS} />
          </Reveal>

          <Reveal delay={0.08} className="mt-14">
            <h3 className="text-xs font-semibold tracking-[0.14em] text-taupe uppercase">
              Terms &amp; Conditions
            </h3>
            <ul className="mt-4 divide-y divide-blush/60 border-t border-blush/60">
              {MEMBERSHIP_TERMS.map((term) => (
                <li key={term} className="py-3 text-sm leading-relaxed text-espresso/80">
                  {term}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="mt-16 text-center">
            <h3 className="font-display text-2xl text-cocoa md:text-3xl">
              {MEMBERSHIP_FINAL_CTA.title}
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-espresso/85">
              {MEMBERSHIP_FINAL_CTA.description}
            </p>
            <div className="mt-6 flex justify-center">
              <BookRitualButton
                href={whatsAppEnquiryLink()}
                label={MEMBERSHIP_FINAL_CTA.ctaLabel}
              />
            </div>
            <p className="mt-4 text-sm text-taupe italic">{MEMBERSHIP_FINAL_CTA.statement}</p>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
