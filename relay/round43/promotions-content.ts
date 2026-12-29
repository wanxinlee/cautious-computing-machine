export interface PromotionOffer {
  description: string;
  price: string;
  usualPrice: string;
}

export interface Promotion {
  slug: string;
  title: string;
  /** Which section of the Promotions page this card belongs to. */
  category: "limited-time" | "ongoing";
  /** Prominent headline figure: a discount, "From $X", or the bundle's lead price. */
  fromPrice: string;
  image: string;
  imageAlt: string;
  /** Short copy shown on ongoing cards (limited-time cards use `offers` instead). */
  description?: string;
  /** Bundle line items shown on limited-time cards. */
  offers?: PromotionOffer[];
  note?: string;
  /** ISO date (YYYY-MM-DD). Omit to make the promotion live immediately. */
  startDate?: string;
  /** ISO date (YYYY-MM-DD). Limited-time promotions are shown through the end of this day.
   * Ongoing promotions omit this entirely and show an "Ongoing Offer" label instead. */
  endDate?: string;
  ctaLabel: string;
  /** "enquire" books via Fresha (the existing enquiry flow); "link" routes to an existing page. */
  ctaKind: "enquire" | "link";
  ctaHref?: string;
}

export const PROMOTIONS: Promotion[] = [
  {
    slug: "cny-facial-glow-up-specials",
    title: "CNY Facial Glow Up Specials",
    category: "limited-time",
    fromPrice: "$328",
    image: "/assets/promotions/cny-facial-poster.webp",
    imageAlt: "The Beauty Ritual CNY Bundle Promo — Facial Glow Up Bundles poster",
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
    ctaLabel: "Enquire About This Offer",
    ctaKind: "enquire",
  },
  {
    slug: "cny-slimming-specials",
    title: "CNY Slimming Specials",
    category: "limited-time",
    fromPrice: "$388",
    image: "/assets/promotions/cny-slimming-poster.webp",
    imageAlt: "The Beauty Ritual CNY Bundle Promo — Slimming poster",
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
    ctaLabel: "Enquire About This Offer",
    ctaKind: "enquire",
  },
  {
    slug: "classic-facial-first-trial-special",
    title: "Classic Facial First-Trial Special",
    category: "ongoing",
    fromPrice: "8% OFF",
    image: "/assets/promotions/classic-facial-trial.webp",
    imageAlt: "OxyJet oxygen spray facial treatment at The Beauty Ritual",
    description:
      "Enjoy 8% off your first Classic Facial treatment. Discover personalised facial treatments tailored to your skin concerns and needs.",
    ctaLabel: "Explore Classic Facials",
    ctaKind: "link",
    ctaHref: "/services/facial/classic-facial",
  },
  {
    slug: "premium-facial-first-trial-special",
    title: "Premium Facial First-Trial Special",
    category: "ongoing",
    fromPrice: "From $168",
    image: "/assets/promotions/premium-facial-trial.webp",
    imageAlt: "Dr. Pen microneedling facial treatment at The Beauty Ritual",
    description:
      "Discover our advanced facial treatments designed to address specific skin concerns, refine skin texture and restore radiance.",
    ctaLabel: "Explore Premium Facials",
    ctaKind: "link",
    ctaHref: "/services/facial/premium-facial",
  },
  {
    slug: "lash-extension-special",
    title: "Lash Extension First-Trial Special",
    category: "ongoing",
    fromPrice: "8% OFF",
    image: "/assets/promotions/lash-extension-trial.webp",
    imageAlt: "Wispy lash extensions close-up at The Beauty Ritual",
    description:
      "Enhance your natural beauty with our customised lash extensions, from soft and natural styles to fuller, more defined designs.",
    ctaLabel: "Explore Lash Extensions",
    ctaKind: "link",
    ctaHref: "/services/lash/lash-extensions",
  },
  {
    slug: "nunu-lash-lift-special",
    title: "NUNU Lash Lift First-Trial Special",
    category: "ongoing",
    fromPrice: "20% OFF",
    image: "/assets/promotions/nunu-lash-lift-trial.webp",
    imageAlt: "Lifted natural lashes from the NUNU Lash Lift treatment at The Beauty Ritual",
    description:
      "Experience our signature Korean NUNU Lash Lift, designed to lift, define and nourish your natural lashes for an effortlessly beautiful look.",
    ctaLabel: "Discover NUNU Lash Lift",
    ctaKind: "link",
    ctaHref: "/services/lash/nunu-lash-lift",
  },
  {
    slug: "slimming-first-trial-special",
    title: "Slimming First-Trial Special",
    category: "ongoing",
    fromPrice: "From $98",
    image: "/assets/promotions/slimming-trial.webp",
    imageAlt: "Slimming body-contouring treatment at The Beauty Ritual",
    description:
      "Discover our range of personalised slimming and body-contouring treatments, tailored to your individual concerns and body goals.",
    ctaLabel: "Explore Slimming Treatments",
    ctaKind: "link",
    ctaHref: "/services/slimming",
  },
];

function parseIsoDateEndOfDay(isoDate: string): number {
  return new Date(`${isoDate}T23:59:59`).getTime();
}

function parseIsoDateStartOfDay(isoDate: string): number {
  return new Date(`${isoDate}T00:00:00`).getTime();
}

/** A promotion is active once its start date has passed and, if it has an end
 * date, before that date has elapsed. Ongoing promotions have no end date and
 * are always active. */
export function isPromotionActive(promotion: Promotion, now: Date = new Date()): boolean {
  const time = now.getTime();
  if (promotion.startDate && time < parseIsoDateStartOfDay(promotion.startDate)) return false;
  if (promotion.endDate && time > parseIsoDateEndOfDay(promotion.endDate)) return false;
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
