import { Link } from "@tanstack/react-router";

import { Reveal } from "./cta-buttons";
import { FEATURED_TREATMENTS } from "@/lib/featured-treatments-content";

export function FeaturedTreatments() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Featured Treatments
          </p>
          <h2 className="mt-3 font-display text-4xl leading-[1.05] text-cocoa md:text-5xl">
            Rituals in Focus
          </h2>
          <p className="mt-4 text-base leading-relaxed text-espresso/90">
            Discover some of our signature treatments, thoughtfully selected for your
            beauty and wellness goals.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {FEATURED_TREATMENTS.map((treatment, index) => (
            <Reveal key={treatment.name} delay={index * 0.05}>
              <Link
                to={treatment.href}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-blush bg-cream transition-all duration-300 ease-out hover:-translate-y-1 hover:border-copper/50 hover:shadow-[0_20px_45px_-24px_rgba(91,57,43,0.4)]"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={treatment.image}
                    alt={treatment.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col p-4">
                  <h3 className="font-display text-base leading-snug text-cocoa">
                    {treatment.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-espresso/80">
                    {treatment.description}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
