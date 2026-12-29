import { Link, createFileRoute } from "@tanstack/react-router";

import { SiteNav } from "@/components/site/nav";
import { SiteFooter } from "@/components/site/footer";
import { Reveal, BookRitualButton } from "@/components/site/cta-buttons";
import {
  getActivePromotions,
  formatPromotionExpiry,
  type Promotion,
} from "@/lib/promotions-content";

export const Route = createFileRoute("/promotions")({
  head: () => ({
    meta: [
      { title: "Promotions | The Beauty Ritual" },
      {
        name: "description",
        content:
          "Current treatment bundles, seasonal offers and first-trial specials at The Beauty Ritual, Singapore.",
      },
    ],
  }),
  component: PromotionsPage,
});

function PromotionCard({ promotion, delay }: { promotion: Promotion; delay: number }) {
  const isLimitedTime = promotion.category === "limited-time";

  return (
    <Reveal delay={delay} className="overflow-hidden rounded-3xl border border-blush bg-cream">
      <div className="grid grid-cols-1 md:grid-cols-5">
        <div className="md:col-span-2">
          <img
            src={promotion.image}
            alt={promotion.imageAlt}
            className="aspect-square w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className={"md:col-span-3 " + (isLimitedTime ? "p-7 md:p-10" : "p-6 md:p-8")}>
          <h2 className="font-display text-2xl text-cocoa md:text-3xl">{promotion.title}</h2>

          {isLimitedTime ? (
            <>
              <p className="mt-1 text-sm font-semibold tracking-wide text-copper">
                From {promotion.fromPrice}
              </p>

              <ul className="mt-6 space-y-3">
                {promotion.offers?.map((offer) => (
                  <li
                    key={offer.description}
                    className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-blush/70 pb-3"
                  >
                    <span className="text-sm text-espresso/90">{offer.description}</span>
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

              {promotion.endDate ? (
                <p className="mt-5 text-xs tracking-wide text-taupe">
                  Promotion ends {formatPromotionExpiry(promotion.endDate)}.
                </p>
              ) : null}

              <div className="mt-6">
                <BookRitualButton label={promotion.ctaLabel} />
              </div>
            </>
          ) : (
            <>
              <p className="mt-2 font-display text-2xl text-copper md:text-3xl">
                {promotion.fromPrice}
              </p>

              <span className="mt-3 inline-block rounded-full bg-blush/60 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.12em] text-taupe uppercase">
                Ongoing Offer
              </span>

              <p className="mt-3 text-sm leading-relaxed text-espresso/90">
                {promotion.description}
              </p>

              <Link
                to={promotion.ctaHref ?? "/"}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-copper to-bronze px-6 py-2.5 text-xs font-semibold tracking-wide text-ivory shadow-[0_10px_28px_-14px_rgba(91,57,43,0.6)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(91,57,43,0.7)]"
              >
                {promotion.ctaLabel}
                <svg
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </>
          )}
        </div>
      </div>
    </Reveal>
  );
}

function PromotionsPage() {
  const activePromotions = getActivePromotions();
  const limitedTime = activePromotions.filter((promotion) => promotion.category === "limited-time");
  const ongoing = activePromotions.filter((promotion) => promotion.category === "ongoing");

  return (
    <main>
      <SiteNav />

      <section className="bg-cream pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="mx-auto max-w-4xl px-5 text-center md:px-8">
          <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
            Promotions
          </p>
          <h1 className="mt-3 font-display text-4xl text-cocoa md:text-5xl">
            A little more for your ritual.
          </h1>
          <p className="mt-4 text-base leading-relaxed text-espresso/90">
            Discover our latest treatment offers and thoughtfully curated bundles.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-14 md:py-16">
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
            <>
              {limitedTime.length > 0 ? (
                <div>
                  <div className="mb-6 md:mb-8">
                    <h2 className="font-display text-2xl text-cocoa md:text-3xl">
                      Limited-Time Promotions
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-espresso/90">
                      Discover our latest exclusive treatment bundles and seasonal offers.
                    </p>
                  </div>
                  <div className="space-y-8">
                    {limitedTime.map((promotion, index) => (
                      <PromotionCard key={promotion.slug} promotion={promotion} delay={index * 0.06} />
                    ))}
                  </div>
                </div>
              ) : null}

              {ongoing.length > 0 ? (
                <div className={limitedTime.length > 0 ? "mt-14 md:mt-16" : ""}>
                  <div className="mb-6 md:mb-8">
                    <h2 className="font-display text-2xl text-cocoa md:text-3xl">
                      First-Trial &amp; Ongoing Specials
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-espresso/90">
                      Experience our signature beauty and wellness treatments at exclusive
                      introductory and promotional rates.
                    </p>
                  </div>
                  <div className="space-y-8">
                    {ongoing.map((promotion, index) => (
                      <PromotionCard key={promotion.slug} promotion={promotion} delay={index * 0.06} />
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
