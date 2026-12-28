import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { StructuredData } from "@/components/StructuredData";
import {
  UnlimitedIcon,
  CoolingIcon,
  LongTermIcon,
  PersonalisedIcon,
  FinerRegrowthIcon,
  StressFreeIcon,
} from "@/components/site/diode-icons";
import { DIODE_PRICING_COLUMNS, DIODE_PRICING_SECTIONS, DIODE_PRICING_NOTES } from "@/lib/diode-pricing";
import { DIODE_FAQS } from "@/lib/diode-faqs";
import {
  DIODE_HERO,
  DIODE_WHY_INTRO,
  DIODE_BENEFITS,
  DIODE_AREAS_INTRO,
  DIODE_AREA_CARDS,
  DIODE_PRICING_INTRO,
  DIODE_BUNDLE_FEATURE,
  DIODE_FINAL_CTA,
} from "@/lib/diode-content";

const DIODE_FAQ_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: DIODE_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const Route = createFileRoute("/services/diode-hair-removal")({
  head: () => ({
    meta: [
      { title: "Diode 808 Hair Removal Singapore | The Beauty Ritual" },
      {
        name: "description",
        content:
          "Diode 808 laser hair removal at The Beauty Ritual Singapore: unlimited shots per session, integrated cooling technology and personalised treatment settings. First trials from $28.",
      },
    ],
  }),
  component: DiodeHairRemovalPage,
});

const BENEFIT_ICONS = [
  UnlimitedIcon,
  CoolingIcon,
  LongTermIcon,
  PersonalisedIcon,
  FinerRegrowthIcon,
  StressFreeIcon,
];

function DiodeHairRemovalPage() {
  return (
    <main className="pb-20 md:pb-0">
      <StructuredData json={DIODE_FAQ_JSONLD} />
      <SiteNav />

      {/* 1. Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-ivory via-cream to-champagne/30 pt-24">
        <div className="pointer-events-none absolute top-10 right-0 h-72 w-72 rounded-full bg-champagne/40 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-10 h-56 w-56 rounded-full bg-blush/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-16 md:grid-cols-5 md:items-center md:px-8 md:py-24">
          <div className="md:col-span-3">
            <Link
              to="/services/facial"
              className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-taupe hover:text-copper"
            >
              &larr; All Services
            </Link>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {DIODE_HERO.eyebrow}
            </p>
            <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.04] text-cocoa md:text-6xl">
              {DIODE_HERO.title}
            </h1>
            <p className="mt-3 font-display text-xl text-cocoa/80 md:text-2xl">
              {DIODE_HERO.tagline}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-espresso/85">
              {DIODE_HERO.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-2.5">
              {DIODE_HERO.highlights.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-copper/30 bg-ivory/70 px-3.5 py-1.5 text-xs font-medium text-espresso"
                >
                  {item}
                </span>
              ))}
            </div>
            <p className="mt-5 font-display text-xl text-copper">{DIODE_HERO.fromPrice}</p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <BookRitualButton label="Book Your Ritual" />
              <a
                href="#pricing"
                className="text-sm font-semibold tracking-wide text-espresso hover:text-copper"
              >
                {DIODE_HERO.secondaryCtaLabel} &rarr;
              </a>
            </div>
          </div>
          <Reveal delay={0.05} className="md:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-blush bg-ivory/80 p-3 shadow-xl">
              <img
                src="/assets/services/diode-treatment-photo.webp"
                alt="Diode 808 hair removal treatment at The Beauty Ritual"
                className="w-full object-contain"
                style={{ aspectRatio: "654 / 866" }}
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Why Choose Our Diode 808? */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div
              className="overflow-hidden rounded-2xl bg-ivory"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src="/assets/services/diode-why-choose-photo.webp"
                alt="Diode 808 hair removal treatment"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {DIODE_WHY_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {DIODE_WHY_INTRO.title}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-x-8 gap-y-7 sm:grid-cols-2">
              {DIODE_BENEFITS.map((benefit, index) => {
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
              {DIODE_AREAS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {DIODE_AREAS_INTRO.title}
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {DIODE_AREA_CARDS.map((card, index) => (
              <Reveal key={card.name} delay={index * 0.05}>
                <div
                  className="overflow-hidden rounded-2xl bg-cream"
                  style={{ aspectRatio: "4 / 5" }}
                >
                  <img
                    src={card.image}
                    alt={card.name}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <h3 className="mt-4 font-display text-lg text-cocoa">{card.name}</h3>
                <p className="mt-1 text-sm font-medium text-copper">{card.fromPrice}</p>
                <p className="mt-2 text-sm leading-relaxed text-espresso/80">
                  {card.areas.join(" \u00b7 ")}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Treatment Pricing */}
      <section id="pricing" className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {DIODE_PRICING_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {DIODE_PRICING_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {DIODE_PRICING_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-14 space-y-14">
            {DIODE_PRICING_SECTIONS.map((section, sectionIndex) => (
              <Reveal key={section.title} delay={sectionIndex * 0.05}>
                <h3 className="font-display text-2xl text-cocoa">{section.title}</h3>

                {/* Desktop / tablet: table */}
                <div className="mt-6 hidden overflow-hidden rounded-2xl border border-blush md:block">
                  <table className="w-full border-collapse text-sm">
                    <thead>
                      <tr className="bg-ivory text-left text-xs tracking-wide text-taupe uppercase">
                        <th className="px-6 py-4 font-medium">Treatment</th>
                        {DIODE_PRICING_COLUMNS.map((column, columnIndex) => (
                          <th
                            key={column.key}
                            className={
                              "px-6 py-4 font-medium " +
                              (columnIndex === DIODE_PRICING_COLUMNS.length - 1
                                ? "bg-champagne/40 font-semibold text-espresso"
                                : "")
                            }
                          >
                            {column.label}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {section.rows.map((row) => (
                        <tr key={row.name} className="border-t border-blush/60">
                          <td className="px-6 py-4 font-medium text-cocoa">{row.name}</td>
                          {DIODE_PRICING_COLUMNS.map((column, columnIndex) => (
                            <td
                              key={column.key}
                              className={
                                "px-6 py-4 text-espresso/90 " +
                                (columnIndex === DIODE_PRICING_COLUMNS.length - 1
                                  ? "bg-champagne/15 font-medium text-espresso"
                                  : "")
                              }
                            >
                              {row.values[column.key] ?? ""}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile: stacked cards */}
                <div className="mt-6 space-y-4 md:hidden">
                  {section.rows.map((row) => (
                    <div key={row.name} className="rounded-xl border border-blush p-5">
                      <p className="font-display text-lg text-cocoa">{row.name}</p>
                      <div className="mt-3 grid grid-cols-3 gap-3 border-t border-blush/60 pt-3 text-center">
                        {DIODE_PRICING_COLUMNS.map((column, columnIndex) => (
                          <div key={column.key}>
                            <p className="text-xs text-taupe">{column.label}</p>
                            <p
                              className={
                                "mt-1 " +
                                (columnIndex === DIODE_PRICING_COLUMNS.length - 1
                                  ? "font-display text-base text-copper"
                                  : "text-sm font-medium text-espresso")
                              }
                            >
                              {row.values[column.key] ?? ""}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.15} className="mt-16 rounded-2xl border border-copper/30 bg-champagne/15 p-8">
            <h3 className="font-display text-2xl text-cocoa">{DIODE_BUNDLE_FEATURE.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-espresso/85">
              {DIODE_BUNDLE_FEATURE.description}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-espresso/70 italic">
              {DIODE_BUNDLE_FEATURE.example}
            </p>
          </Reveal>

          <Reveal delay={0.18} className="mt-10 space-y-2">
            {DIODE_PRICING_NOTES.map((note) => (
              <p key={note} className="flex gap-2 text-sm leading-relaxed text-espresso/80">
                <span aria-hidden className="mt-1.5 h-1 w-1 flex-none rounded-full bg-copper" />
                {note}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 5. FAQs & Booking */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <FaqAccordion items={DIODE_FAQS} />
          </Reveal>

          <Reveal delay={0.1} className="mt-16 text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {DIODE_FINAL_CTA.eyebrow}
            </p>
            <h3 className="mt-3 font-display text-2xl text-cocoa md:text-3xl">
              {DIODE_FINAL_CTA.title}
            </h3>
            <p className="mt-3 font-display text-xl text-copper">{DIODE_FINAL_CTA.fromPrice}</p>
            <p className="mt-2 text-sm text-espresso/85">{DIODE_FINAL_CTA.highlightsLine}</p>
            <p className="mt-1 text-sm text-espresso/85">{DIODE_FINAL_CTA.locationsLine}</p>
            <div className="mt-6 flex justify-center">
              <BookRitualButton label={DIODE_FINAL_CTA.ctaLabel} />
            </div>
            <p className="mt-4 text-sm text-taupe italic">{DIODE_FINAL_CTA.statement}</p>
          </Reveal>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
