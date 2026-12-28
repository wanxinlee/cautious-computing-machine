import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import {
  TargetedIcon,
  ThermalIcon,
  PerspirationIcon,
  FirmnessIcon,
  MultiAreaIcon,
  ProgressIcon,
  TummyAreaIcon,
  BackAreaIcon,
  ThighsAreaIcon,
} from "@/components/site/intensive-slim-icons";
import { StructuredData } from "@/components/StructuredData";
import { otherSlimmingTreatments } from "@/lib/slimming-treatments";
import { LOCATIONS } from "@/lib/locations-data";
import {
  INTENSIVE_SLIM_HERO,
  INTENSIVE_SLIM_DIFFERENCE_INTRO,
  INTENSIVE_SLIM_BENEFITS,
  INTENSIVE_SLIM_AREAS_INTRO,
  INTENSIVE_SLIM_AREAS,
  INTENSIVE_SLIM_RECOMMENDATION_INTRO,
  INTENSIVE_SLIM_SINGLE_OPTION,
  INTENSIVE_SLIM_TWO_AREA_OPTION,
  INTENSIVE_SLIM_COMBINATIONS,
  INTENSIVE_SLIM_DEDUCTION_NOTE,
  INTENSIVE_SLIM_RESULTS_INTRO,
  INTENSIVE_SLIM_RESULTS_DISCLAIMER,
  INTENSIVE_SLIM_PROGRAMME_INTRO,
  INTENSIVE_SLIM_BUNDLES,
  INTENSIVE_SLIM_PROGRAMME_NOTES,
  INTENSIVE_SLIM_PROGRAMME_CTA_LABEL,
  INTENSIVE_SLIM_PROGRAMME_REASSURANCE,
  INTENSIVE_SLIM_FAQS,
  INTENSIVE_SLIM_FINAL_CTA,
} from "@/lib/intensive-slim-content";

const INTENSIVE_SLIM_FAQ_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: INTENSIVE_SLIM_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const Route = createFileRoute("/services/slimming/intensive-slim")({
  head: () => ({
    meta: [
      { title: "Intensive Slim Singapore | Featured Body Programme | The Beauty Ritual" },
      {
        name: "description",
        content:
          "Intensive Slim at The Beauty Ritual Singapore: a featured body-contouring programme combining 448kHz thermal care with personalised multi-area treatment planning. First trials from $158.",
      },
    ],
  }),
  component: IntensiveSlimPage,
});

const BENEFIT_ICONS = [
  TargetedIcon,
  ThermalIcon,
  PerspirationIcon,
  FirmnessIcon,
  MultiAreaIcon,
  ProgressIcon,
];
const AREA_ICONS = [TummyAreaIcon, BackAreaIcon, ThighsAreaIcon];

function PhotoPlaceholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div
      className={
        "flex items-center justify-center rounded-2xl border border-dashed border-copper/40 bg-cream/60 p-6 text-center " +
        className
      }
    >
      <p className="text-xs font-semibold tracking-[0.1em] text-taupe uppercase">
        Photo needed: {label}
      </p>
    </div>
  );
}

function programmeEnquiryLink() {
  const somerset = LOCATIONS[0];
  const message = encodeURIComponent("Hi! I'd like to enquire about an Intensive Slim programme.");
  return `https://wa.me/${somerset.phoneHref.replace("+", "")}?text=${message}`;
}

function IntensiveSlimPage() {
  const related = otherSlimmingTreatments("/services/slimming/intensive-slim");

  return (
    <main className="pb-20 md:pb-0">
      <StructuredData json={INTENSIVE_SLIM_FAQ_JSONLD} />
      <SiteNav />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ivory via-cream to-champagne/30 pt-24">
        <div className="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-champagne/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-56 w-56 rounded-full bg-blush/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-16 md:grid-cols-5 md:items-center md:px-8 md:py-24">
          <div className="md:col-span-3">
            <Link
              to="/services/slimming"
              className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-taupe hover:text-copper"
            >
              &larr; All Body Rituals
            </Link>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {INTENSIVE_SLIM_HERO.eyebrow}
            </p>
            <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.04] text-cocoa md:text-6xl">
              {INTENSIVE_SLIM_HERO.heading}
            </h1>
            <p className="mt-3 font-display text-xl text-cocoa/80 md:text-2xl">
              {INTENSIVE_SLIM_HERO.tagline}
            </p>
            <div className="mt-5 max-w-lg space-y-3 text-base leading-relaxed text-espresso/85">
              {INTENSIVE_SLIM_HERO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {INTENSIVE_SLIM_HERO.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-copper/30 bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-espresso"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INTENSIVE_SLIM_HERO.pricingOptions.map((option) => (
                <div
                  key={option.label}
                  className={
                    "rounded-2xl border p-5 " +
                    (option.recommended
                      ? "border-copper/40 bg-champagne/15"
                      : "border-blush bg-ivory/70")
                  }
                >
                  <p className="text-xs font-semibold tracking-wide text-taupe uppercase">
                    {option.label}
                    {option.recommended ? (
                      <span className="ml-2 rounded-full bg-copper px-2 py-0.5 text-xs text-ivory normal-case">
                        Recommended
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-2 font-display text-3xl text-cocoa">{option.firstTrial}</p>
                  <p className="mt-1 text-xs text-taupe">First Trial</p>
                  <p className="mt-2 text-sm text-espresso/70">Usual Price {option.usualPrice}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6">
              <BookRitualButton label={INTENSIVE_SLIM_HERO.primaryCtaLabel} />
              <a
                href="#difference"
                className="text-sm font-semibold tracking-wide text-espresso hover:text-copper"
              >
                {INTENSIVE_SLIM_HERO.secondaryCtaLabel} &rarr;
              </a>
            </div>
          </div>
          <Reveal delay={0.05} className="md:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-blush bg-ivory shadow-xl">
              <video
                className="mx-auto h-auto max-h-[640px] w-full max-w-sm"
                src="/assets/services/intensive-slim-hero.mp4"
                poster="/assets/services/intensive-slim-hero-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
              >
                Your browser does not support embedded video.
              </video>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. The Intensive Slim Difference */}
      <section id="difference" className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div
              className="overflow-hidden rounded-2xl bg-ivory"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src="/assets/services/seven-day-intensive-treatment.webp"
                alt="Intensive Slim body-contouring treatment"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {INTENSIVE_SLIM_DIFFERENCE_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {INTENSIVE_SLIM_DIFFERENCE_INTRO.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-espresso/85">
              {INTENSIVE_SLIM_DIFFERENCE_INTRO.description}
            </p>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {INTENSIVE_SLIM_BENEFITS.map((benefit, index) => {
                const Icon = BENEFIT_ICONS[index];
                return (
                  <div key={benefit.key}>
                    <Icon />
                    <h3 className="mt-3 font-display text-lg text-cocoa">{benefit.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">
                      {benefit.copy}
                    </p>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Treatment Areas */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {INTENSIVE_SLIM_AREAS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {INTENSIVE_SLIM_AREAS_INTRO.title}
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {INTENSIVE_SLIM_AREAS.map((area, index) => {
              const Icon = AREA_ICONS[index];
              return (
                <Reveal key={area.name} delay={index * 0.05}>
                  {area.image ? (
                    <div
                      className="overflow-hidden rounded-2xl bg-cream"
                      style={{ aspectRatio: "4 / 5" }}
                    >
                      <img
                        src={area.image}
                        alt={area.name}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    </div>
                  ) : (
                    <PhotoPlaceholder label={area.name} className="aspect-[4/5]" />
                  )}
                  <div className="mt-4 flex justify-center">
                    <Icon />
                  </div>
                  <h3 className="mt-2 text-center font-display text-lg text-cocoa">{area.name}</h3>
                  <p className="mt-1 text-center text-sm leading-relaxed text-espresso/80">
                    {area.copy}
                  </p>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Why We Recommend Two Areas */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {INTENSIVE_SLIM_RECOMMENDATION_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {INTENSIVE_SLIM_RECOMMENDATION_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {INTENSIVE_SLIM_RECOMMENDATION_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
            <Reveal className="rounded-2xl border border-blush bg-ivory p-7">
              <h3 className="font-display text-xl text-cocoa">
                {INTENSIVE_SLIM_SINGLE_OPTION.label}
              </h3>
              <ul className="mt-4 space-y-2">
                {INTENSIVE_SLIM_SINGLE_OPTION.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-espresso/85">
                    <span aria-hidden className="mt-1.5 h-1 w-1 flex-none rounded-full bg-copper" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-blush/60 pt-4">
                <p className="font-display text-2xl text-cocoa">
                  {INTENSIVE_SLIM_SINGLE_OPTION.firstTrial}
                </p>
                <p className="mt-0.5 text-xs text-taupe">
                  First Trial &middot; Usual Price {INTENSIVE_SLIM_SINGLE_OPTION.usualPrice}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.05} className="rounded-2xl border border-copper/40 bg-champagne/15 p-7">
              <h3 className="font-display text-xl text-cocoa">
                {INTENSIVE_SLIM_TWO_AREA_OPTION.label}
                <span className="ml-2 rounded-full bg-copper px-2.5 py-0.5 align-middle text-xs font-semibold text-ivory">
                  {INTENSIVE_SLIM_TWO_AREA_OPTION.recommendedLabel}
                </span>
              </h3>
              <ul className="mt-4 space-y-2">
                {INTENSIVE_SLIM_TWO_AREA_OPTION.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm text-espresso/85">
                    <span aria-hidden className="mt-1.5 h-1 w-1 flex-none rounded-full bg-copper" />
                    {point}
                  </li>
                ))}
              </ul>
              <div className="mt-5 border-t border-copper/30 pt-4">
                <p className="font-display text-2xl text-cocoa">
                  {INTENSIVE_SLIM_TWO_AREA_OPTION.firstTrial}
                </p>
                <p className="mt-0.5 text-xs text-taupe">
                  First Trial &middot; Usual Price {INTENSIVE_SLIM_TWO_AREA_OPTION.usualPrice}
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-10 text-center">
            <p className="text-xs font-semibold tracking-wide text-taupe uppercase">
              Popular Combinations
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-3">
              {INTENSIVE_SLIM_COMBINATIONS.map((combo) => (
                <span
                  key={combo}
                  className="rounded-full border border-blush bg-ivory px-4 py-2 text-sm text-espresso"
                >
                  {combo}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.12} className="mt-8 rounded-xl border border-blush bg-ivory p-5">
            <p className="text-sm leading-relaxed text-espresso/80">
              {INTENSIVE_SLIM_DEDUCTION_NOTE}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 5. Real Customers. Real Journeys. */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {INTENSIVE_SLIM_RESULTS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {INTENSIVE_SLIM_RESULTS_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {INTENSIVE_SLIM_RESULTS_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((setNumber) => (
              <Reveal key={setNumber} delay={setNumber * 0.05}>
                <div className="grid grid-cols-2 gap-2">
                  <PhotoPlaceholder
                    label={`Customer ${setNumber}, Before`}
                    className="aspect-[4/5]"
                  />
                  <PhotoPlaceholder
                    label={`Customer ${setNumber}, After`}
                    className="aspect-[4/5]"
                  />
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <p className="flex min-h-7 items-center justify-center text-center text-xs font-semibold tracking-wide text-taupe uppercase">
                    Before
                  </p>
                  <p className="flex min-h-7 items-center justify-center text-center text-xs font-semibold tracking-wide text-taupe uppercase">
                    After
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-taupe">
            {INTENSIVE_SLIM_RESULTS_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* 6. Your Intensive Slim Programme */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {INTENSIVE_SLIM_PROGRAMME_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {INTENSIVE_SLIM_PROGRAMME_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {INTENSIVE_SLIM_PROGRAMME_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
            <Reveal>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-taupe uppercase">
                First Trial Experience
              </h3>
              <div className="mt-4 space-y-3">
                {INTENSIVE_SLIM_HERO.pricingOptions.map((option) => (
                  <div
                    key={option.label}
                    className="flex items-center justify-between rounded-xl border border-blush bg-ivory px-5 py-4"
                  >
                    <div>
                      <p className="font-medium text-cocoa">
                        {option.label}
                        {option.recommended ? (
                          <span className="ml-2 text-xs font-semibold text-copper">
                            Recommended
                          </span>
                        ) : null}
                      </p>
                      <p className="text-xs text-taupe">Usual Price {option.usualPrice}</p>
                    </div>
                    <p className="font-display text-xl text-copper">{option.firstTrial}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <h3 className="text-xs font-semibold tracking-[0.14em] text-taupe uppercase">
                Intensive Slim Programme Bundles
              </h3>
              <div className="mt-4 space-y-3">
                {INTENSIVE_SLIM_BUNDLES.map((bundle) => (
                  <div
                    key={bundle.label}
                    className="flex items-center justify-between rounded-xl border border-copper/30 bg-champagne/15 px-5 py-4"
                  >
                    <p className="font-medium text-cocoa">{bundle.label}</p>
                    <p className="font-display text-xl text-copper">{bundle.price}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="mt-10 space-y-2">
            {INTENSIVE_SLIM_PROGRAMME_NOTES.map((note) => (
              <p key={note} className="flex gap-2 text-sm leading-relaxed text-espresso/80">
                <span aria-hidden className="mt-1.5 h-1 w-1 flex-none rounded-full bg-copper" />
                {note}
              </p>
            ))}
          </Reveal>

          <Reveal delay={0.14} className="mt-10 text-center">
            <div className="flex justify-center">
              <BookRitualButton
                href={programmeEnquiryLink()}
                label={INTENSIVE_SLIM_PROGRAMME_CTA_LABEL}
              />
            </div>
            <p className="mt-4 text-sm text-taupe italic">
              {INTENSIVE_SLIM_PROGRAMME_REASSURANCE}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. FAQs & Booking */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <FaqAccordion items={INTENSIVE_SLIM_FAQS} />
          </Reveal>

          <Reveal delay={0.1} className="mt-16 text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {INTENSIVE_SLIM_FINAL_CTA.eyebrow}
            </p>
            <h3 className="mt-3 font-display text-2xl text-cocoa md:text-3xl">
              {INTENSIVE_SLIM_FINAL_CTA.title}
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-espresso/85">
              {INTENSIVE_SLIM_FINAL_CTA.description}
            </p>
            <p className="mt-3 font-display text-xl text-copper">
              {INTENSIVE_SLIM_FINAL_CTA.fromPriceLine}
            </p>
            <p className="text-sm text-espresso/80">{INTENSIVE_SLIM_FINAL_CTA.twoAreaLine}</p>
            <p className="mt-1 text-sm text-espresso/80">
              {INTENSIVE_SLIM_FINAL_CTA.locationsLine}
            </p>
            <div className="mt-6 flex justify-center">
              <BookRitualButton label={INTENSIVE_SLIM_FINAL_CTA.ctaLabel} />
            </div>
            <p className="mt-4 text-sm text-taupe italic">{INTENSIVE_SLIM_FINAL_CTA.statement}</p>

            {related.length > 0 ? (
              <div className="mt-10 border-t border-blush pt-6">
                <p className="text-xs tracking-wide text-taupe uppercase">
                  Explore Our Other Body Rituals
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2">
                  {related.map((item) => (
                    <Link
                      key={item.href}
                      to={item.href}
                      className="text-sm font-medium text-espresso hover:text-copper"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : null}
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
