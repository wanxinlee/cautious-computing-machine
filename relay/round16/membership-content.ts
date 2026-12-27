import type { FaqItem } from "./diode-faqs";

export const MEMBERSHIP_HERO = {
  eyebrow: "The Beauty Ritual Membership",
  title: "Your Beauty Ritual, Rewarded.",
  description:
    "More value with every visit. Enjoy exclusive savings, birthday privileges and the flexibility to indulge in your favourite beauty rituals.",
  supportingText: "No recurring fees. Just store credits and exclusive privileges.",
  ctaLabel: "Explore Membership Privileges",
};

export const MEMBERSHIP_TIERS_INTRO = {
  eyebrow: "Exclusive Membership Privileges",
  title: "Choose Your Ritual",
  description:
    "Every dollar purchased goes towards your treatments, with exclusive savings to make your regular beauty rituals even more rewarding.",
};

export interface MembershipTierDisplay {
  name: string;
  tone: "bronze" | "silver" | "gold";
  creditValue: string;
  discount: string;
  birthday: string;
  validity: string;
}

export const MEMBERSHIP_TIER_DISPLAY: MembershipTierDisplay[] = [
  {
    name: "Bronze",
    tone: "bronze",
    creditValue: "$500",
    discount: "10%",
    birthday: "15%",
    validity: "2 Years",
  },
  {
    name: "Silver",
    tone: "silver",
    creditValue: "$800",
    discount: "15%",
    birthday: "20%",
    validity: "2 Years",
  },
  {
    name: "Gold",
    tone: "gold",
    creditValue: "$1,000",
    discount: "20%",
    birthday: "30%",
    validity: "2 Years",
  },
];

export const MEMBERSHIP_SERVICES_INTRO = {
  eyebrow: "More Than Just Savings",
  title: "One Membership. Endless Beauty Rituals.",
  description:
    "Enjoy the flexibility of using your store credits across a range of beauty and wellness treatments, with the freedom to choose what suits your needs.",
};

export interface MembershipServiceTile {
  name: string;
  image: string | null;
  alt: string;
}

export const MEMBERSHIP_SERVICE_TILES: MembershipServiceTile[] = [
  {
    name: "Facial Treatments",
    image: "/assets/services/premium-facial-hub.webp",
    alt: "Facial treatment at The Beauty Ritual",
  },
  {
    name: "Lash Services",
    image: "/assets/services/membership-lash.webp",
    alt: "Lash service at The Beauty Ritual",
  },
  {
    name: "Head Spa",
    image: "/assets/services/membership-headspa.webp",
    alt: "Head spa treatment at The Beauty Ritual",
  },
  {
    name: "Diode Hair Removal",
    image: "/assets/services/membership-diode.webp",
    alt: "Diode hair removal at The Beauty Ritual",
  },
  {
    name: "Nail Services",
    image: "/assets/services/nail-services-photo.webp",
    alt: "Nail service at The Beauty Ritual",
  },
];

export const MEMBERSHIP_SERVICES_NOTE =
  "Diode hair removal is applicable to à la carte sessions only. Nail services are available at our Ang Mo Kio outlet only. Slimming treatments are excluded from the credit membership programme.";

export interface MembershipBenefit {
  key: string;
  title: string;
  copy: string;
}

export const MEMBERSHIP_BENEFITS: MembershipBenefit[] = [
  {
    key: "credits",
    title: "Flexible Store Credits",
    copy: "Use your credit balance across eligible beauty services.",
  },
  {
    key: "birthday",
    title: "Exclusive Birthday Privileges",
    copy: "Enjoy additional savings once during your birthday month.",
  },
  {
    key: "validity",
    title: "2 Years Validity",
    copy: "Enjoy your favourite treatments at your own pace.",
  },
  {
    key: "shared",
    title: "Beauty Is Better Shared",
    copy: "Membership credits can be shared with friends and family members, allowing your loved ones to enjoy your membership privileges too.",
  },
  {
    key: "outlets",
    title: "One Membership, Two Outlets",
    copy: "Membership credits can be utilised across both our Ang Mo Kio and Somerset outlets, giving you the flexibility to visit whichever location is most convenient for you.",
  },
];

export const MEMBERSHIP_TERMS = [
  "Credits can be used on all services except slimming treatments.",
  "Credits have a validity of 2 years from the date of purchase.",
  "Membership credits can be shared with friends and family members.",
  "Membership credits can be utilised across both Ang Mo Kio and Somerset outlets.",
  "Membership credits cannot be utilised during the designated Chinese New Year (CNY) surcharge period.",
  "During the CNY surcharge period, members may still enjoy their respective membership tier discounts, provided their remaining credit balance exceeds the total cost of services received during their appointment.",
  "Payment must be made separately during the CNY surcharge period, and applicable surcharges will still apply.",
];

export const MEMBERSHIP_FAQS: FaqItem[] = [
  {
    question: "Is there a separate membership fee?",
    answer: "No. The amount purchased goes towards your usable store credit balance.",
  },
  {
    question: "How long are my store credits valid for?",
    answer: "Credits are valid for two years from the date of purchase.",
  },
  {
    question: "Which treatments can I use my credits for?",
    answer:
      "Credits can be used for eligible facial, lash, head spa, à la carte hair removal and nail services. Slimming treatments are excluded.",
  },
  {
    question: "How does my birthday privilege work?",
    answer:
      "Members enjoy a special discount according to their membership tier, redeemable once during their birthday month.",
  },
  {
    question: "Am I required to purchase a treatment package?",
    answer:
      "No. Our credit membership is designed to give customers greater flexibility in choosing their eligible beauty treatments.",
  },
  {
    question: "Can I share my membership with friends and family?",
    answer:
      "Yes! Your membership credits can be shared with friends and family members and utilised across both our Ang Mo Kio and Somerset outlets.",
  },
  {
    question: "Can I use my membership credits during the CNY surcharge period?",
    answer:
      "Membership credits cannot be utilised during the designated CNY surcharge period. However, you may still enjoy your respective membership tier discount, provided your remaining credit balance exceeds the total cost of services received during your appointment. Separate payment is required, and applicable CNY surcharges will still apply.",
  },
];

export const MEMBERSHIP_FINAL_CTA = {
  title: "Make Self-Care Your Ritual.",
  description:
    "We believe beauty should be something you look forward to, never something you feel pressured into. Enjoy thoughtful treatments, exclusive privileges and the freedom to care for yourself at your own pace.",
  ctaLabel: "Enquire About Membership",
  statement: "No gimmicks. No hard selling. Just real care.",
};
