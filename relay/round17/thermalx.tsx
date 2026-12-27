import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { BodyTreatmentComparison } from "@/components/site/body-treatment-comparison";
import { StructuredData } from "@/components/StructuredData";
import { otherSlimmingTreatments } from "@/lib/slimming-treatments";
import {
  THERMALX_HERO,
  THERMALX_TECH_INTRO,
  THERMALX_HANDLES_INTRO,
  THERMALX_HANDLES,
  THERMALX_BENEFITS_INTRO,
  THERMALX_BENEFITS,
  THERMALX_SUITABLE_FOR,
  THERMALX_SUITABILITY_NOTE,
  THERMALX_AREAS_INTRO,
  THERMALX_AREAS,
  THERMALX_COMPARISON_INTRO,
  THERMALX_COMPARISON_ROWS,
  THERMALX_LEFT_PANEL,
  THERMALX_RIGHT_PANEL,
  THERMALX_RESULTS_INTRO,
  THERMALX_RESULTS_DISCLAIMER,
  THERMALX_FAQS,
  THERMALX_FINAL_CTA,
} from "@/lib/thermalx-content";

const THERMALX_FAQ_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: THERMALX_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const Route = createFileRoute("/services/slimming/thermalx")({
  head: () => ({
    meta: [
      { title: "ThermalX Singapore | Body Contouring Treatment | The Beauty Ritual" },
      {
        name: "description",
        content:
          "ThermalX at The Beauty Ritual Singapore: a personalised multi-technology body treatment combining thermal energy, vacuum suction and fascia-focused techniques. First trial $98.",
      },
    ],
  }),
  component: ThermalXPage,
});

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

function ThermalXPage() {
  const related = otherSlimmingTreatments("/services/slimming/thermalx");

  return (
    <main className="pb-20 md:pb-0">
      <StructuredData json={THERMALX_FAQ_JSONLD} />
      <SiteNav />

      {/* 1. Hero Banner */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-24">
        <img
          src="/assets/services/thermalx-treatment.webp"
          alt="ThermalX treatment with the 448kHz thermal handle at The Beauty Ritual"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-cocoa/80 via-cocoa/35 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 md:px-8">
          <Link
            to="/services/slimming"
            className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-ivory/80 hover:text-champagne"
          >
            &larr; All Body Rituals
          </Link>
          <p className="text-xs font-semibold tracking-[0.18em] text-champagne uppercase">
            {THERMALX_HERO.eyebrow}
          </p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.04] text-ivory md:text-6xl">
            {THERMALX_HERO.title}
          </h1>
          <p className="mt-3 font-display text-xl text-ivory/90 md:text-2xl">
            {THERMALX_HERO.tagline}
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/85">
            {THERMALX_HERO.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-ivory/25 pt-6">
            <div>
              <p className="text-xs tracking-wide text-ivory/70 uppercase">First Trial</p>
              <p className="font-display text-2xl text-ivory">{THERMALX_HERO.firstTrial}</p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-ivory/70 uppercase">Usual Price</p>
              <p className="font-display text-2xl text-ivory">{THERMALX_HERO.usualPrice}</p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-ivory/70 uppercase">Duration</p>
              <p className="font-display text-2xl text-ivory">{THERMALX_HERO.duration}</p>
            </div>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <BookRitualButton label="Book Your Ritual" />
            <Link
              to="/services/slimming/thermalx-pro"
              className="text-sm font-medium text-ivory/80 hover:text-champagne"
            >
              {THERMALX_HERO.exploreProLabel} &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Discover ThermalX Technology */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div
              className="overflow-hidden rounded-2xl bg-ivory"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src="/assets/services/thermalx-treatment.webp"
                alt="ThermalX multi-technology body treatment"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_TECH_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_TECH_INTRO.title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-espresso/85">
              {THERMALX_TECH_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-8 grid grid-cols-1 divide-y divide-blush/60 border-t border-blush/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {THERMALX_TECH_INTRO.features.map((feature) => (
                <p
                  key={feature}
                  className="py-3 text-center text-xs font-semibold tracking-wide text-taupe uppercase sm:px-3"
                >
                  {feature}
                </p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Four Specialised Treatment Handles */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_HANDLES_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_HANDLES_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {THERMALX_HANDLES_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {THERMALX_HANDLES.map((handle, index) => (
              <Reveal key={handle.number} delay={index * 0.05}>
                <div
                  className="overflow-hidden rounded-2xl bg-cream"
                  style={{ aspectRatio: "1 / 1" }}
                >
                  <img
                    src={handle.image}
                    alt={handle.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <p className="mt-4 font-display text-2xl text-champagne">{handle.number}</p>
                <h3 className="mt-1 font-display text-lg text-cocoa">{handle.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">
                  {handle.description}
                </p>
                <ul className="mt-3 space-y-1.5">
                  {handle.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-xs text-espresso/75">
                      <span
                        aria-hidden
                        className="mt-1 h-1 w-1 flex-none rounded-full bg-copper"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Treatment Benefits & Suitability */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div
              className="overflow-hidden rounded-2xl bg-ivory"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src="/assets/services/thermalx-treatment.webp"
                alt="ThermalX body-contouring treatment at The Beauty Ritual"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_BENEFITS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_BENEFITS_INTRO.title}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {THERMALX_BENEFITS.map((benefit) => (
                <div key={benefit.title}>
                  <h3 className="font-display text-lg text-cocoa">{benefit.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">
                    {benefit.copy}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 border-t border-blush pt-6">
              <h3 className="text-xs font-semibold tracking-[0.14em] text-taupe uppercase">
                Who Is It For?
              </h3>
              <p className="mt-2 text-sm text-espresso/85">
                May be suitable for customers concerned with:
              </p>
              <ul className="mt-3 space-y-2">
                {THERMALX_SUITABLE_FOR.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-espresso/85">
                    <span aria-hidden className="mt-1.5 h-1 w-1 flex-none rounded-full bg-copper" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-taupe">
                {THERMALX_SUITABILITY_NOTE}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Targeted Treatment Areas */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_AREAS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_AREAS_INTRO.title}
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {THERMALX_AREAS.map((area, index) => (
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
                <h3 className="mt-4 text-center font-display text-lg text-cocoa">{area.name}</h3>
                <p className="mt-1 text-center text-sm leading-relaxed text-espresso/80">
                  {area.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. ThermalX vs ThermalX Pro */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_COMPARISON_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_COMPARISON_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
              {THERMALX_COMPARISON_INTRO.description}
            </p>
          </Reveal>

          <div className="mt-12">
            <BodyTreatmentComparison
              leftLabel="ThermalX"
              rightLabel="ThermalX Pro"
              leftImage={{
                src: "/assets/services/handles/thermal-handle.webp",
                alt: "ThermalX 448kHz thermal handle",
              }}
              rightImage={{
                src: "/assets/services/handles/dds-handle.webp",
                alt: "ThermalX Pro DDS/EMS handle",
              }}
              rows={THERMALX_COMPARISON_ROWS}
              leftPanel={THERMALX_LEFT_PANEL}
              rightPanel={THERMALX_RIGHT_PANEL}
            />
          </div>
        </div>
      </section>

      {/* 7. Real Customer Results */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_RESULTS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_RESULTS_INTRO.title}
            </h2>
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
            {THERMALX_RESULTS_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* 8. FAQ & Booking */}
      <section id="pricing" className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">
              Your Questions, Answered
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <FaqAccordion items={THERMALX_FAQS} />
          </Reveal>

          <Reveal delay={0.1} className="mt-16 text-center">
            <h3 className="font-display text-2xl text-cocoa md:text-3xl">
              {THERMALX_FINAL_CTA.title}
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-espresso/85">
              {THERMALX_FINAL_CTA.description}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-6">
              <BookRitualButton label={THERMALX_FINAL_CTA.primaryCtaLabel} />
              <Link
                to="/services/slimming/thermalx-pro"
                className="inline-flex items-center text-sm font-semibold tracking-wide text-copper hover:text-cocoa"
              >
                {THERMALX_FINAL_CTA.secondaryCtaLabel} &rarr;
              </Link>
            </div>
            <p className="mt-4 text-sm text-taupe italic">{THERMALX_FINAL_CTA.statement}</p>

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
