export interface FeaturedTreatment {
  name: string;
  href: string;
  image: string;
  description: string;
}

/**
 * Rituals in Focus — homepage spotlight. Edit this array to change which
 * treatments are featured; the section itself needs no changes.
 */
export const FEATURED_TREATMENTS: FeaturedTreatment[] = [
  {
    name: "Intensive Slim",
    href: "/services/slimming/intensive-slim",
    image: "/assets/services/seven-day-intensive-treatment.webp",
    description:
      "Targeted body contouring and weight management treatment designed around your individual goals.",
  },
  {
    name: "ThermalX",
    href: "/services/slimming/thermalx",
    image: "/assets/services/thermalx-treatment.webp",
    description:
      "Targeted area treatment designed to help you burn fats, firm skin and achieve your body contouring goals.",
  },
  {
    name: "Micro Spicule Skin Renewal",
    href: "/services/facial/micro-spicule",
    image: "/assets/services/micro-spicule/about-photo.webp",
    description:
      "Advanced skin renewal care to improve the appearance of uneven texture and dullness.",
  },
  {
    name: "NUNU Lash Lift",
    href: "/services/lash/nunu-lash-lift",
    image: "/assets/services/nunu-lash-lift-hero.webp",
    description: "A Korean lash lifting ritual designed to lift, define and nourish your natural lashes.",
  },
  {
    name: "Lumi Peel Glass Skin Treatment",
    href: "/services/facial/lumi-peel-glow-treatment",
    image: "/assets/services/lumi-peel-hero.webp",
    description:
      "A gentle Korean peel that exfoliates, brightens dull skin, refines pores and improves skin texture for a radiant, luminous complexion.",
  },
];
