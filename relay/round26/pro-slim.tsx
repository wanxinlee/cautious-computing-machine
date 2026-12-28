import { createFileRoute, Link } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { BookRitualButton, Reveal } from "@/components/site/cta-buttons";
import { FaqAccordion } from "@/components/site/faq-accordion";
import {
  NeedleFreeIcon,
  AssessmentIcon,
  ComplementaryIcon,
  GuidanceIcon,
} from "@/components/site/pro-slim-icons";
import { StructuredData } from "@/components/StructuredData";
import { otherSlimmingTreatments } from "@/lib/slimming-treatments";
import { LOCATIONS } from "@/lib/locations-data";
import {
  PRO_SLIM_HERO,
  PRO_SLIM_UNDERSTANDING,
  PRO_SLIM_APPROACH_INTRO,
  PRO_SLIM_CHARACTERISTICS,
  PRO_SLIM_FAQS,
  PRO_SLIM_FINAL_CTA,
} from "@/lib/pro-slim-content";

const PRO_SLIM_FAQ_JSONLD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: PRO_SLIM_FAQS.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
});

export const Route = createFileRoute("/services/slimming/pro-slim")({
  head: () => ({
    meta: [
      { title: "Pro Slim | The Beauty Ritual" },
      {
        name: "description",
        content:
          "Pro Slim at The Beauty Ritual, Singapore: a needle-free airjet peptide treatment, offered as a complementary option within a personalised body-care routine.",
      },
    ],
  }),
  component: ProSlimPage,
});

const CHARACTERISTIC_ICONS = [NeedleFreeIcon, AssessmentIcon, ComplementaryIcon, GuidanceIcon];

function proSlimEnquiryLink() {
  const somerset = LOCATIONS[0];
  const message = encodeURIComponent("Hi! I'd like to enquire about Pro Slim.");
  return `https://wa.me/${somerset.phoneHref.replace("+", "")}?text=${message}`;
}

function ProSlimPage() {
  const related = otherSlimmingTreatments("/services/slimming/pro-slim");

  return (
    <main className="pb-20 md:pb-0">
      <StructuredData json={PRO_SLIM_FAQ_JSONLD} />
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
              {PRO_SLIM_HERO.eyebrow}
            </p>
            <h1 className="mt-3 max-w-xl font-display text-5xl leading-[1.04] text-cocoa md:text-6xl">
              {PRO_SLIM_HERO.title}
            </h1>
            <p className="mt-3 font-display text-xl text-cocoa/80 md:text-2xl">
              {PRO_SLIM_HERO.tagline}
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-espresso/85">
              {PRO_SLIM_HERO.description}
            </p>
            <div className="mt-6 border-t border-blush pt-6">
              <p className="font-display text-2xl text-cocoa">{PRO_SLIM_HERO.priceLine}</p>
              <p className="mt-1 text-sm text-taupe">{PRO_SLIM_HERO.priceNote}</p>
            </div>
            <div className="mt-8">
              <BookRitualButton href={proSlimEnquiryLink()} label={PRO_SLIM_HERO.ctaLabel} />
            </div>
          </div>
          <Reveal delay={0.05} className="md:col-span-2">
            <div className="overflow-hidden rounded-2xl border border-blush bg-ivory/80 p-3 shadow-xl">
              <img
                src="/assets/services/pro-slim-treatment.webp"
                alt="Pro Slim airjet peptide treatment at The Beauty Ritual"
                className="w-full object-contain"
                style={{ aspectRatio: "1 / 1" }}
                loading="lazy"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Understanding Pro Slim */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-5 md:grid-cols-2 md:items-center md:px-8">
          <Reveal>
            <div className="flex aspect-[4/5] items-center justify-center rounded-2xl border border-dashed border-copper/40 bg-ivory p-6 text-center">
              <p className="text-xs font-semibold tracking-[0.1em] text-taupe uppercase">
                Photo needed: Pro Slim airjet device
                <br />
                Recommended 1200 &times; 1500px
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {PRO_SLIM_UNDERSTANDING.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {PRO_SLIM_UNDERSTANDING.title}
            </h2>
            <div className="mt-5 space-y-4 text-base leading-relaxed text-espresso/85">
              {PRO_SLIM_UNDERSTANDING.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. A Personalised Approach */}
      <section className="bg-ivory py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
              {PRO_SLIM_APPROACH_INTRO.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl text-cocoa md:text-4xl">
              {PRO_SLIM_APPROACH_INTRO.title}
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
            {PRO_SLIM_CHARACTERISTICS.map((item, index) => {
              const Icon = CHARACTERISTIC_ICONS[index];
              return (
                <div key={item.key}>
                  <Icon />
                  <h3 className="mt-3 font-display text-lg text-cocoa">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-espresso/80">{item.copy}</p>
                </div>
              );
            })}
          </Reveal>
        </div>
      </section>

      {/* 4. FAQs & Enquiry */}
      <section className="bg-cream py-20 md:py-28">
        <div className="mx-auto max-w-3xl px-5 md:px-8">
          <Reveal className="text-center">
            <h2 className="font-display text-3xl text-cocoa md:text-4xl">
              Frequently Asked Questions
            </h2>
          </Reveal>
          <Reveal delay={0.05} className="mt-10">
            <FaqAccordion items={PRO_SLIM_FAQS} />
          </Reveal>

          <Reveal delay={0.1} className="mt-16 text-center">
            <h3 className="font-display text-2xl text-cocoa md:text-3xl">
              {PRO_SLIM_FINAL_CTA.title}
            </h3>
            <p className="mt-3 font-display text-xl text-copper">
              {PRO_SLIM_FINAL_CTA.priceLine} <span className="text-taupe">|</span>{" "}
              {PRO_SLIM_FINAL_CTA.priceNote}
            </p>
            <p className="mt-2 text-sm text-espresso/80">{PRO_SLIM_FINAL_CTA.locationsLine}</p>
            <div className="mt-6 flex justify-center">
              <BookRitualButton href={proSlimEnquiryLink()} label={PRO_SLIM_FINAL_CTA.ctaLabel} />
            </div>
            <p className="mt-4 text-sm text-taupe italic">{PRO_SLIM_FINAL_CTA.statement}</p>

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
