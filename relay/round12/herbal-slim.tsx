import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { StructuredData } from "@/components/StructuredData";
import { otherSlimmingTreatments } from "@/lib/slimming-treatments";
import {
  HERBAL_HERO,
  HERBAL_INTRO,
  HERBAL_BENEFITS,
  HERBAL_SUITABLE_FOR,
  HERBAL_SUITABILITY_NOTE,
  HERBAL_STEPS,
  HERBAL_RESULTS_DISCLAIMER,
  HERBAL_SLIM_FAQS,
  HERBAL_FINAL_CTA,
} from "@/lib/herbal-slim-content";

const HERBAL_FAQ_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HERBAL_SLIM_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const Route = createFileRoute("/services/slimming/herbal-slim")({
  head: () => ({
    meta: [
      { title: "Herbal Slim | The Beauty Ritual" },
      {
        name: "description",
        content:
          "Herbal Slim: a traditional warmed herbal compress and massage ritual at The Beauty Ritual, Singapore, that supports circulation and eases water retention.",
      },
    ],
  }),
  component: HerbalSlimPage,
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

function HerbalSlimPage() {
  const related = otherSlimmingTreatments("/services/slimming/herbal-slim");

  return (
    <main className="pb-20 md:pb-0">
      <StructuredData json={HERBAL_FAQ_JSONLD} />
      <SiteNav />

      {/* 1. Hero */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden pt-24">
        <img
          src="/assets/services/herbal-wrap.webp"
          alt="Herbal Slim treatment at The Beauty Ritual"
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
            {HERBAL_HERO.eyebrow}
          </p>
          <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.04] text-ivory md:text-6xl">
            {HERBAL_HERO.title}
          </h1>
          <p className="mt-3 font-display text-xl text-ivory/90 md:text-2xl">
            {HERBAL_HERO.tagline}
          </p>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-ivory/85">
            {HERBAL_HERO.description}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-ivory/25 pt-6">
            <div>
              <p className="text-xs tracking-wide text-ivory/70 uppercase">First Trial</p>
              <p className="font-display text-2xl text-ivory">{HERBAL_HERO.firstTrial}</p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-ivory/70 uppercase">Usual Price</p>
              <p className="font-display text-2xl text-ivory">{HERBAL_HERO.usualPrice}</p>
            </div>
            <div>
              <p className="text-xs tracking-wide text-ivory/70 uppercase">Duration</p>
              <p className="font-display text-2xl text-ivory">{HERBAL_HERO.duration}</p>
            </div>
          </div>
          <div className="mt-8">
            <BookRitualButton label="Book Your Ritual" />
          </div>
        </div>
      </section>

      {/* 2. Discover Our Signature Herbal Treatment */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border border-blush bg-ivory shadow-xl">
              <video
                className="mx-auto h-auto max-h-[720px] w-full max-w-sm"
                src="/assets/services/herbal-slim-treatment.mp4"
                poster="/assets/services/herbal-slim-treatment-poster.jpg"
                autoPlay
                muted
                loop
                playsInline
                controls
                preload="metadata"
              >
                Your browser does not support embedded video.
              </video>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {HERBAL_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {HERBAL_INTRO.title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-espresso/85">
              {HERBAL_INTRO.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-5 text-sm text-taupe italic">{HERBAL_INTRO.complementaryNote}</p>
          </Reveal>
        </div>
      </section>

      {/* 3. Benefits & Suitability */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div
              className="overflow-hidden rounded-2xl bg-cream"
              style={{ aspectRatio: "4 / 5" }}
            >
              <img
                src="/assets/services/herbal-slim-treatment.webp"
                alt="Herbal Slim treatment in progress"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              Benefits &amp; Suitability
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              What Herbal Slim Can Do for You
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
              {HERBAL_BENEFITS.map((benefit) => (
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
              <ul className="mt-3 space-y-2">
                {HERBAL_SUITABLE_FOR.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-espresso/85">
                    <span aria-hidden className="mt-1.5 h-1 w-1 flex-none rounded-full bg-copper" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-xs leading-relaxed text-taupe">{HERBAL_SUITABILITY_NOTE}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 4. The Herbal Slim Experience */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              The Journey
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              The Herbal Slim Experience
            </h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {HERBAL_STEPS.map((step, index) => (
              <Reveal key={step.step} delay={index * 0.05}>
                {step.image ? (
                  <div
                    className="overflow-hidden rounded-2xl bg-ivory"
                    style={{ aspectRatio: "4 / 5" }}
                  >
                    <img
                      src={step.image}
                      alt={step.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <PhotoPlaceholder label={step.title} className="aspect-[4/5]" />
                )}
                <p className="mt-5 font-display text-3xl text-champagne">{step.step}</p>
                <h3 className="mt-1 font-display text-lg text-cocoa">{step.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">{step.copy}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Real Customers. Real Experiences. */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              Results
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              Real Customers. Real Experiences.
            </h2>
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((setNumber) => (
              <Reveal key={setNumber} delay={setNumber * 0.05}>
                <div className="grid grid-cols-2 gap-2">
                  <PhotoPlaceholder label={`Customer ${setNumber}, Before`} className="aspect-[4/5]" />
                  <PhotoPlaceholder label={`Customer ${setNumber}, After`} className="aspect-[4/5]" />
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
            {HERBAL_RESULTS_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* 6. FAQ & Booking */}
      <section id="pricing" className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              Questions &amp; Booking
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <FaqAccordion items={HERBAL_SLIM_FAQS} />
          </Reveal>

          <Reveal delay={0.1} className="mt-16 text-center">
            <h3 className="font-display text-2xl text-cocoa md:text-3xl">
              {HERBAL_FINAL_CTA.title}
            </h3>
            <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-espresso/85">
              {HERBAL_FINAL_CTA.description}
            </p>
            <div className="mt-6 flex justify-center">
              <BookRitualButton label={HERBAL_FINAL_CTA.ctaLabel} />
            </div>
            <p className="mt-4 text-sm text-taupe italic">{HERBAL_FINAL_CTA.statement}</p>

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
