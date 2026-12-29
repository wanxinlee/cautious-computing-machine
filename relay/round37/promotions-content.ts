export interface PromotionOffer {
  description: string;
  price: string;
  usualPrice: string;
}

export interface Promotion {
  slug: string;
  title: string;
  fromPrice: string;
  image: string;
  imageAlt: string;
  offers: PromotionOffer[];
  note?: string;
  /** ISO date (YYYY-MM-DD). Omit to make the promotion live immediately. */
  startDate?: string;
  /** ISO date (YYYY-MM-DD). The promotion is shown through the end of this day. */
  endDate: string;
}

export const PROMOTIONS: Promotion[] = [
  {
    slug: "cny-facial-glow-up-specials",
    title: "CNY Facial Glow Up Specials",
    fromPrice: "$328",
    image: "/assets/services/xe-lha-peel-hero.webp",
    imageAlt: "Facial glow treatment at The Beauty Ritual",
    offers: [
      {
        description: "Micro Spicule + XE LHA Peel",
        price: "$328",
        usualPrice: "$486",
      },
      {
        description: "Micro Spicule + Lumi Peel",
        price: "$388",
        usualPrice: "$596",
      },
    ],
    startDate: "2026-12-29",
    endDate: "2027-02-28",
  },
  {
    slug: "cny-slimming-specials",
    title: "CNY Slimming Specials",
    fromPrice: "$388",
    image: "/assets/services/thermalx-treatment.webp",
    imageAlt: "Body slimming treatment at The Beauty Ritual",
    offers: [
      {
        description: "Herbal Slim + 2 vials of Pro Slim",
        price: "$388",
        usualPrice: "$514",
      },
      {
        description: "4 ThermalX sessions + 4 vials of Pro Slim",
        price: "$988",
        usualPrice: "$1,264",
      },
      {
        description: "Intensive Slim 6 sessions",
        price: "$888",
        usualPrice: "$1,188",
      },
      {
        description: "Intensive Slim 10 sessions",
        price: "$1,288",
        usualPrice: "$1,980",
      },
    ],
    note: "Intensive Slim sessions are counted per treatment area. Treating two areas in one visit utilises two sessions.",
    startDate: "2026-12-29",
    endDate: "2027-02-28",
  },
];

function parseIsoDateEndOfDay(isoDate: string): number {
  return new Date(`${isoDate}T23:59:59`).getTime();
}

function parseIsoDateStartOfDay(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00`).getTime();
}

/** A promotion is active only once its start date has passed and before its end date has elapsed. */
export function isPromotionActive(promotion: Promotion, now: Date = new Date()): boolean {
  const time = now.getTime();
  if (promotion.startDate && time < parseIsoDateStartOfDay(promotion.startDate)) return false;
  if (time > parseIsoDateEndOfDay(promotion.endDate)) return false;
  return true;
}

export function getActivePromotions(now: Date = new Date()): Promotion[] {
  return PROMOTIONS.filter((promotion) => isPromotionActive(promotion, now));
}

export function formatPromotionExpiry(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString("en-SG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Slim announcement bar shown above the main navigation. Toggle `enabled` to
 * turn the bar off entirely; it also auto-hides whenever there is no active
 * promotion, so an expired campaign never lingers on screen.
 */
export const ANNOUNCEMENT_BAR = {
  enabled: true,
  message: "Discover our latest promotions, exclusive treatment bundles and first-trial specials.",
  linkLabel: "View Promotions",
  href: "/promotions",
};
