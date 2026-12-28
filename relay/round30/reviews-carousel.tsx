import { useState } from "react";

import { Reveal } from "./cta-buttons";
import {
  HOMEPAGE_REVIEWS_INTRO,
  HOMEPAGE_REVIEWS,
  HOMEPAGE_REVIEW_LINKS,
  type HomepageReview,
} from "@/lib/homepage-reviews-content";

function StarRow() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {Array.from({ length: 5 }).map((_, index) => (
        <svg key={index} viewBox="0 0 20 20" className="h-4 w-4 text-copper" fill="currentColor">
          <path d="M10 1.5l2.5 5.6 6.1.6-4.6 4.1 1.3 6-5.3-3.1-5.3 3.1 1.3-6-4.6-4.1 6.1-.6z" />
        </svg>
      ))}
    </div>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 flex-none text-copper" aria-hidden>
      <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth={1.5} />
      <path
        d="M12 7.5v9M8 10.5c0-1.7 1.8-3 4-3s4 1.3 4 3-1.8 3-4 3"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

function ReviewCard({ review, className = "" }: { review: HomepageReview; className?: string }) {
  return (
    <div
      className={
        "flex flex-col justify-between rounded-2xl border border-blush bg-ivory p-6 " + className
      }
    >
      <div>
        <StarRow />
        <p className="mt-4 text-sm leading-relaxed text-espresso/85">{review.text}</p>
      </div>
      <div className="mt-5 flex items-center justify-between border-t border-blush/60 pt-4">
        <div className="flex items-center gap-2 text-xs text-taupe">
          <GoogleIcon />
          Posted on Google
        </div>
        <span className="text-xs text-taupe">{review.date}</span>
      </div>
    </div>
  );
}

export function ReviewsCarousel() {
  const [paused, setPaused] = useState(false);
  const cardClass = "w-[280px] flex-none sm:w-[320px]";

  return (
    <section className="bg-champagne py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold tracking-[0.18em] text-espresso/80 uppercase">
            {HOMEPAGE_REVIEWS_INTRO.eyebrow}
          </p>
          <h2 className="mt-3 font-display text-4xl text-cocoa md:text-5xl">
            {HOMEPAGE_REVIEWS_INTRO.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-espresso/85">
            {HOMEPAGE_REVIEWS_INTRO.description}
          </p>
        </Reveal>

        <Reveal delay={0.05} className="relative mt-14">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 hidden w-16 bg-gradient-to-r from-champagne to-transparent md:block" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 hidden w-16 bg-gradient-to-l from-champagne to-transparent md:block" />

          {/* Mobile: manual swipeable track, no auto-animation */}
          <div className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-2 md:hidden">
            {HOMEPAGE_REVIEWS.map((review, index) => (
              <ReviewCard key={index} review={review} className={cardClass + " snap-start"} />
            ))}
          </div>

          {/* Desktop: continuous auto-scrolling marquee */}
          <div className="hidden overflow-hidden md:block">
            <div
              className="flex w-max gap-5 animate-marquee"
              data-paused={paused}
              style={{ animationPlayState: paused ? "paused" : "running" }}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
            >
              {[...HOMEPAGE_REVIEWS, ...HOMEPAGE_REVIEWS].map((review, index) => (
                <ReviewCard key={index} review={review} className={cardClass} />
              ))}
            </div>
          </div>

          <div className="mt-6 hidden justify-center md:flex">
            <button
              type="button"
              onClick={() => setPaused((current) => !current)}
              aria-pressed={paused}
              className="inline-flex items-center gap-2 rounded-full border border-espresso/20 bg-ivory/70 px-4 py-2 text-xs font-medium text-espresso hover:border-espresso/40"
            >
              {paused ? (
                <>
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                    <path d="M6 4l10 6-10 6z" />
                  </svg>
                  Play reviews
                </>
              ) : (
                <>
                  <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
                    <path d="M6 4h3v12H6zM11 4h3v12h-3z" />
                  </svg>
                  Pause reviews
                </>
              )}
            </button>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-x-8 gap-y-2">
          <a
            href={HOMEPAGE_REVIEW_LINKS.somerset.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-espresso/80 hover:text-espresso"
          >
            {HOMEPAGE_REVIEW_LINKS.somerset.label} &rarr;
          </a>
          <a
            href={HOMEPAGE_REVIEW_LINKS.angMoKio.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-espresso/80 hover:text-espresso"
          >
            {HOMEPAGE_REVIEW_LINKS.angMoKio.label} &rarr;
          </a>
        </Reveal>
      </div>
    </section>
  );
}
