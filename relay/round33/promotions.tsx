import { createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { Reveal, BookRitualButton } from "@/components/site/cta-buttons";
import { getActivePromotions, formatPromotionExpiry } from "@/lib/promotions-content";

export const Route = createFileRoute("/promotions")({
  head: () => ({
    meta: [
      { title: "Promotions | The Beauty Ritual" },
      {
        name: "description",
        content:
          "Current seasonal treatment offers and bundles at The Beauty Ritual, Singapore.",
      },
    ],
  }),
  component: PromotionsPage,
});

function PromotionsPage() {
  const activePromotions = getActivePromotions();

  return (
    <main>
      <SiteNav />

      <section className="bg-cream pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Seasonal Specials
          </p>
          <h1 className="mt-3 font-display text-4xl text-cocoa md:text-5xl">
            A little more for your ritual.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-espresso/90">
            Discover our latest treatment offers and thoughtfully curated bundles.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16 md:py-20">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          {activePromotions.length === 0 ? (
            <Reveal className="rounded-2xl border border-blush bg-cream p-10 text-center">
              <p className="text-base text-espresso/90">
                There are no active promotions right now. Check back soon, or{" "}
                <a
                  href="https://www.instagram.com/thebeautyritual.sg/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-copper underline underline-offset-4"
                >
                  follow us on Instagram
                </a>{" "}
                for the latest offers.
              </p>
            </Reveal>
          ) : (
            <div className="space-y-10">
              {activePromotions.map((promotion, index) => (
                <Reveal
                  key={promotion.slug}
                  delay={index * 0.06}
                  className="overflow-hidden rounded-3xl border border-blush bg-cream"
                >
                  <div className="grid grid-cols-1 md:grid-cols-5">
                    <div className="md:col-span-2">
                      <img
                        src={promotion.image}
                        alt={promotion.imageAlt}
                        className="h-56 w-full object-cover md:h-full"
                        loading="lazy"
                      />
                    </div>
                    <div className="p-7 md:col-span-3 md:p-10">
                      <h2 className="font-display text-2xl text-cocoa md:text-3xl">
                        {promotion.title}
                      </h2>
                      <p className="mt-1 text-sm font-semibold tracking-wide text-copper">
                        From {promotion.fromPrice}
                      </p>

                      <ul className="mt-6 space-y-3">
                        {promotion.offers.map((offer) => (
                          <li
                            key={offer.description}
                            className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-blush/70 pb-3"
                          >
                            <span className="text-sm text-espresso/90">
                              {offer.description}
                            </span>
                            <span className="text-sm font-semibold text-cocoa">
                              {offer.price}{" "}
                              <span className="font-normal text-taupe line-through">
                                U.P. {offer.usualPrice}
                              </span>
                            </span>
                          </li>
                        ))}
                      </ul>

                      {promotion.note ? (
                        <p className="mt-5 text-xs leading-relaxed text-taupe">{promotion.note}</p>
                      ) : null}

                      <p className="mt-5 text-xs tracking-wide text-taupe">
                        Promotion ends {formatPromotionExpiry(promotion.endDate)}.
                      </p>

                      <div className="mt-6">
                        <BookRitualButton label="Enquire About This Offer" />
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
