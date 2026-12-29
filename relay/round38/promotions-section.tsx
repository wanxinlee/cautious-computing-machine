import { Link } from "@tanstack/react-router";

import { getActivePromotions } from "@/lib/promotions-content";

const MOBILE_IMAGES = [
  { src: "/assets/services/xe-lha-peel-hero.webp", alt: "Facial glow treatment at The Beauty Ritual" },
  { src: "/assets/services/thermalx-treatment.webp", alt: "Body slimming treatment at The Beauty Ritual" },
  { src: "/assets/services/nunu-lash-lift-card.webp", alt: "Lash lift treatment at The Beauty Ritual" },
];

export function PromotionsSection() {
  if (getActivePromotions().length === 0) return null;

  return (
    <section className="bg-cream py-8 md:py-10">
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <Link
          to="/promotions"
          className="group hidden overflow-hidden transition-shadow duration-300 ease-out hover:shadow-[0_24px_48px_-28px_rgba(91,57,43,0.35)] md:block"
        >
          <img
            src="/assets/promotions/promotions-banner.webp"
            alt="Explore The Beauty Ritual's latest promotions and first-trial offers."
            className="block h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.01]"
            loading="lazy"
          />
        </Link>

        <Link to="/promotions" className="group block md:hidden">
          <p className="text-center text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Exclusive Offers
          </p>
          <h2 className="mt-3 text-center font-display text-3xl leading-[1.05] text-cocoa">
            Your next beauty ritual awaits.
          </h2>
          <p className="mt-3 text-center text-sm leading-relaxed text-espresso/90">
            Discover our latest promotions, exclusive treatment bundles and first-trial specials.
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2.5">
            {MOBILE_IMAGES.map((image) => (
              <div key={image.src} className="aspect-square overflow-hidden rounded-2xl">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  loading="lazy"
                />
              </div>
            ))}
          </div>

          <span className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-copper to-bronze px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-[0_10px_28px_-14px_rgba(91,57,43,0.6)] transition-shadow duration-300 group-hover:shadow-[0_16px_34px_-12px_rgba(91,57,43,0.7)]">
            View All Promotions &amp; First Trials
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </Link>
      </div>
    </section>
  );
}
