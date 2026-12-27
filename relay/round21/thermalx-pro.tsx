import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { BodyTreatmentComparison } from "@/components/site/body-treatment-comparison";
import { StructuredData } from "@/components/StructuredData";
import { otherSlimmingTreatments } from "@/lib/slimming-treatments";
import {
  THERMALX_PRO_HERO,
  THERMALX_PRO_UPGRADE_INTRO,
  THERMALX_PRO_BENEFITS_INTRO,
  THERMALX_PRO_BENEFITS,
  THERMALX_PRO_HANDLES_INTRO,
  THERMALX_PRO_HANDLES,
  THERMALX_PRO_AREAS_INTRO,
  THERMALX_PRO_AREAS,
  THERMALX_PRO_COMPARISON_INTRO,
  THERMALX_PRO_COMPARISON_ROWS,
  THERMALX_PRO_LEFT_PANEL,
  THERMALX_PRO_RIGHT_PANEL,
  THERMALX_PRO_SUITABLE_FOR,
  THERMALX_PRO_SUITABILITY_NOTE,
  THERMALX_PRO_SAFETY_NOTE,
  THERMALX_PRO_FAQS,
  THERMALX_PRO_FINAL_CTA,
} from "@/lib/thermalx-pro-content";

const THERMALX_PRO_FAQ_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: THERMALX_PRO_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const Route = createFileRoute("/services/slimming/thermalx-pro")({
  head: () => ({
    meta: [
      { title: "ThermalX Pro Singapore | Enhanced Body Contouring | The Beauty Ritual" },
      {
        name: "description",
        content:
          "ThermalX Pro at The Beauty Ritual Singapore: an enhanced body-contouring treatment with DDS/EMS muscle stimulation and fascia-focused care. First trial $118.",
      },
    ],
  }),
  component: ThermalXProPage,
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

function ThermalXProPage() {
  const related = otherSlimmingTreatments("/services/slimming/thermalx-pro");

  return (
    <main className="pb-20 md:pb-0">
      <StructuredData json={THERMALX_PRO_FAQ_JSONLD} />
      <SiteNav />

      {/* 1. Hero */}
      <section className="bg-gradient-to-br from-ivory via-cream to-champagne/30 pt-24">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-16 md:grid-cols-2 md:items-center md:px-8 md:py-24">
          <Reveal>
            <Link
              to="/services/slimming"
              className="mb-4 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-taupe hover:text-copper"
            >
              &larr; All Body Rituals
            </Link>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_PRO_HERO.eyebrow}
            </p>
            <h1 className="mt-3 font-display text-5xl leading-[1.04] text-cocoa md:text-6xl">
              {THERMALX_PRO_HERO.title}
            </h1>
            <p className="mt-3 font-display text-xl text-cocoa/80 md:text-2xl">
              {THERMALX_PRO_HERO.tagline}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-espresso/85">
              {THERMALX_PRO_HERO.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-blush pt-6">
              <div>
                <p className="text-xs tracking-wide text-taupe uppercase">First Trial</p>
                <p className="font-display text-2xl text-cocoa">{THERMALX_PRO_HERO.firstTrial}</p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-taupe uppercase">Usual Price</p>
                <p className="font-display text-2xl text-cocoa">{THERMALX_PRO_HERO.usualPrice}</p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-taupe uppercase">Duration</p>
                <p className="font-display text-2xl text-cocoa">{THERMALX_PRO_HERO.duration}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-taupe italic">{THERMALX_PRO_HERO.handlesNote}</p>
            <div className="mt-8">
              <BookRitualButton label="Book Your Ritual" />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="overflow-hidden rounded-2xl border border-blush bg-ivory/80 p-3 shadow-xl">
              <img
                src="/assets/services/thermalx-pro-treatment.webp"
                alt="ThermalX Pro treatment with the DDS/EMS handle"
                className="w-full object-contain"
                style={{ aspectRatio: "1285 / 1606" }}
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Beyond Conventional Body Contouring */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div
              className="overflow-hidden rounded-2xl bg-ivory"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src="/assets/services/thermalx-pro-treatment.webp"
                alt="ThermalX Pro DDS treatment"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_PRO_UPGRADE_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_PRO_UPGRADE_INTRO.title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-espresso/85">
              {THERMALX_PRO_UPGRADE_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. Key Benefits */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_PRO_BENEFITS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_PRO_BENEFITS_INTRO.title}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-12 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {THERMALX_PRO_BENEFITS.map((benefit) => (
              <div key={benefit.title}>
                <h3 className="font-display text-lg text-cocoa">{benefit.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">{benefit.copy}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 4. Five Specialised Technologies */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_PRO_HANDLES_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_PRO_HANDLES_INTRO.title}
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-taupe">
              {THERMALX_PRO_HANDLES_INTRO.note}
            </p>
          </Reveal>

          <div className="mt-14 grid grid-cols-2 gap-10 lg:grid-cols-3">
            {THERMALX_PRO_HANDLES.map((handle, index) => (
              <Reveal key={handle.number} delay={index * 0.05}>
                <div className="relative overflow-hidden rounded-2xl bg-ivory" style={{ aspectRatio: "1 / 1" }}>
                  <img
                    src={handle.image}
                    alt={handle.name}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                  {handle.exclusive ? (
                    <span className="absolute top-3 right-3 rounded-full bg-copper px-3 py-1 text-[10px] font-semibold tracking-wide text-ivory uppercase shadow">
                      Exclusive to ThermalX Pro
                    </span>
                  ) : null}
                </div>
                <p className="mt-5 font-display text-2xl text-champagne">{handle.number}</p>
                <h3 className="mt-1 font-display text-lg text-cocoa">{handle.name}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">
                  {handle.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Treatment Areas */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {THERMALX_PRO_AREAS_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_PRO_AREAS_INTRO.title}
            </h2>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-3">
            {THERMALX_PRO_AREAS.map((area, index) => (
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
              {THERMALX_PRO_COMPARISON_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {THERMALX_PRO_COMPARISON_INTRO.title}
            </h2>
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
              rows={THERMALX_PRO_COMPARISON_ROWS}
              leftPanel={THERMALX_PRO_LEFT_PANEL}
              rightPanel={THERMALX_PRO_RIGHT_PANEL}
            />
          </div>
        </div>
      </section>

      {/* 7. Who Is It For? */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">
              Is ThermalX Pro Right for You?
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <p className="text-sm text-espresso/85">
              Suitable for assessment for customers concerned with:
            </p>
            <ul className="mt-3 space-y-2">
              {THERMALX_PRO_SUITABLE_FOR.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-espresso/85">
                  <span aria-hidden className="mt-1.5 h-1 w-1 flex-none rounded-full bg-copper" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm text-espresso/85">{THERMALX_PRO_SUITABILITY_NOTE}</p>
            <p className="mt-6 border-t border-blush pt-5 text-xs leading-relaxed text-taupe">
              {THERMALX_PRO_SAFETY_NOTE}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 8. FAQs & Booking */}
      <section id="pricing" className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">
              Your Questions, Answered
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <FaqAccordion items={THERMALX_PRO_FAQS} />
          </Reveal>

          <Reveal delay={0.1} className="mt-16 text-center">
            <h3 className="font-display text-2xl text-cocoa md:text-3xl">
              {THERMALX_PRO_FINAL_CTA.title}
            </h3>
            <p className="mt-3 font-display text-xl text-copper">
              First Trial {THERMALX_PRO_FINAL_CTA.firstTrial}{" "}
              <span className="text-taupe">|</span> Usual Price{" "}
              {THERMALX_PRO_FINAL_CTA.usualPrice}
            </p>
            <p className="mt-2 text-sm text-espresso/80">
              {THERMALX_PRO_FINAL_CTA.locationsLine}
            </p>
            <div className="mt-6 flex justify-center">
              <BookRitualButton label={THERMALX_PRO_FINAL_CTA.ctaLabel} />
            </div>
            <p className="mt-4 text-sm text-taupe italic">{THERMALX_PRO_FINAL_CTA.statement}</p>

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
