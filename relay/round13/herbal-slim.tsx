import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import { BeforeAfterGallery } from "@/components/site/before-after-gallery";
import { StructuredData } from "@/components/StructuredData";
import { otherSlimmingTreatments } from "@/lib/slimming-treatments";
import {
  HERBAL_HERO,
  HERBAL_INTRO,
  HERBAL_BENEFITS,
  HERBAL_SUITABLE_FOR,
  HERBAL_SUITABILITY_NOTE,
  HERBAL_RESULTS,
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

function HerbalSlimPage() {
  const related = otherSlimmingTreatments("/services/slimming/herbal-slim");

  return (
    <main className="pb-20 md:pb-0">
      <StructuredData json={HERBAL_FAQ_JSONLD} />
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
              {HERBAL_HERO.eyebrow}
            </p>
            <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.04] text-cocoa md:text-6xl">
              {HERBAL_HERO.title}
            </h1>
            <p className="mt-3 font-display text-xl text-cocoa/80 md:text-2xl">
              {HERBAL_HERO.tagline}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-espresso/85">
              {HERBAL_HERO.description}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-blush pt-6">
              <div>
                <p className="text-xs tracking-wide text-taupe uppercase">First Trial</p>
                <p className="font-display text-2xl text-cocoa">{HERBAL_HERO.firstTrial}</p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-taupe uppercase">Usual Price</p>
                <p className="font-display text-2xl text-cocoa">{HERBAL_HERO.usualPrice}</p>
              </div>
              <div>
                <p className="text-xs tracking-wide text-taupe uppercase">Duration</p>
                <p className="font-display text-2xl text-cocoa">{HERBAL_HERO.duration}</p>
              </div>
            </div>
            <div className="mt-8">
              <BookRitualButton label="Book Your Ritual" />
            </div>
          </div>
          <Reveal delay={0.05} className="md:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-blush bg-ivory/80 p-3 shadow-xl">
              <img
                src="/assets/services/hero-massage-photo.webp"
                alt="Herbal Slim treatment at The Beauty Ritual"
                className="w-full object-contain"
                style={{ aspectRatio: "1132 / 1389" }}
                loading="lazy"
              />
            </div>
          </Reveal>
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

      {/* 4. Real Customers. Real Experiences. */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              Results
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              Real Customers. Real Experiences.
            </h2>
          </Reveal>
          <div className="mt-12">
            <BeforeAfterGallery
              sets={HERBAL_RESULTS}
              treatmentName="Herbal Slim"
              aspectRatio="5/4"
            />
          </div>
          <p className="mx-auto mt-8 max-w-2xl text-center text-xs leading-relaxed text-taupe">
            {HERBAL_RESULTS_DISCLAIMER}
          </p>
        </div>
      </section>

      {/* 5. FAQ & Booking */}
      <section id="pricing" className="bg-ivory py-20 md:py-28">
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
