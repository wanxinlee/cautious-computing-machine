import { Link } from "@tanstack/react-router";

import { Reveal } from "./cta-buttons";
import { getActivePromotions } from "@/lib/promotions-content";

export function PromotionsSection() {
  const activePromotions = getActivePromotions();
  if (activePromotions.length === 0) return null;

  return (
    <section className="bg-cream py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-xl">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Seasonal Specials
          </p>
          <h2 className="mt-3 font-display text-3xl leading-[1.05] text-cocoa md:text-4xl">
            A little more for your ritual.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-espresso/90">
            Discover our latest treatment offers and thoughtfully curated bundles.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {activePromotions.map((promotion, index) => (
            <Reveal
              key={promotion.slug}
              delay={index * 0.06}
              className="group flex overflow-hidden rounded-2xl border border-blush bg-ivory"
            >
              <Link to="/promotions" className="flex w-full flex-col sm:flex-row">
                <div className="h-40 w-full flex-none overflow-hidden sm:h-auto sm:w-40">
                  <img
                    src={promotion.image}
                    alt={promotion.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center p-6">
                  <h3 className="font-display text-xl text-cocoa">{promotion.title}</h3>
                  <p className="mt-1.5 text-sm font-semibold tracking-wide text-copper">
                    From {promotion.fromPrice}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1} className="mt-8 flex justify-center">
          <Link
            to="/promotions"
            className="inline-flex items-center gap-2 rounded-full border border-espresso/20 px-6 py-2.5 text-sm font-medium text-espresso hover:border-copper hover:text-copper"
          >
            View All Promotions
            <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>
      </div>
    </section>
  );
}
