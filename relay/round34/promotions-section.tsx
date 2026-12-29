import { Link } from "@tanstack/react-router";

import { getActivePromotions } from "@/lib/promotions-content";

export function PromotionsSection() {
  if (getActivePromotions().length === 0) return null;

  return (
    <section className="bg-cream py-8 md:py-10">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Link
          to="/promotions"
          className="group block overflow-hidden transition-shadow duration-300 ease-out hover:shadow-[0_24px_48px_-28px_rgba(91,57,43,0.35)]"
        >
          <img
            src="/assets/promotions/promotions-banner.webp"
            alt="Explore The Beauty Ritual's latest promotions and first-trial offers."
            className="block h-auto w-full transition-transform duration-300 ease-out group-hover:scale-[1.01]"
            loading="lazy"
          />
        </Link>
      </div>
    </section>
  );
}
