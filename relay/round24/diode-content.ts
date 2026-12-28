export const DIODE_HERO = {
  eyebrow: "Diode 808 Hair Removal",
  title: "Effortlessly Smooth Skin.",
  tagline: "Long-lasting smoothness. Advanced cooling technology. Personalised care.",
  description:
    "Experience a more comfortable approach to hair removal with our Diode 808 technology. Designed to progressively reduce unwanted hair regrowth, our treatment combines integrated cooling technology with personalised settings and thorough treatment coverage.",
  highlights: ["Unlimited shots per session", "Integrated cooling technology", "No hard selling"],
  fromPrice: "First trials from $28.",
  secondaryCtaLabel: "View Treatment Areas & Pricing",
};

export const DIODE_WHY_INTRO = {
  eyebrow: "Advanced Technology, Thoughtful Care",
  title: "Smooth Skin. Simplified.",
};

export interface DiodeBenefit {
  key: string;
  title: string;
  copy: string;
}

export const DIODE_BENEFITS: DiodeBenefit[] = [
  {
    key: "unlimited",
    title: "Unlimited Shots Per Session",
    copy: "We do not impose a fixed shot limit, allowing our therapists to provide thorough coverage of the selected treatment area according to the appropriate treatment protocol.",
  },
  {
    key: "cooling",
    title: "Integrated Cooling Technology",
    copy: "The cooling handpiece helps maintain skin comfort throughout the treatment. Most customers experience a cooling sensation rather than heat.",
  },
  {
    key: "longterm",
    title: "Long-Term Hair Reduction",
    copy: "Targets hair follicles to progressively reduce unwanted hair regrowth over a course of treatments.",
  },
  {
    key: "personalised",
    title: "Personalised Treatment Settings",
    copy: "Treatment settings are adjusted according to individual skin tone, hair type, treatment area and sensitivity.",
  },
  {
    key: "finer",
    title: "Finer, Sparser Regrowth",
    copy: "With consistent treatments, hair regrowth may gradually become finer and less noticeable.",
  },
  {
    key: "stressfree",
    title: "A Stress-Free Experience",
    copy: "Enjoy transparent pricing, honest recommendations and professional care without the pressure of hard selling.",
  },
];

export const DIODE_AREAS_INTRO = {
  eyebrow: "Personalised to Your Needs",
  title: "Smoothness, Wherever You Need It.",
};

export interface DiodeAreaCard {
  name: string;
  fromPrice: string;
  areas: string[];
  image: string;
}

export const DIODE_AREA_CARDS: DiodeAreaCard[] = [
  {
    name: "Small Areas",
    fromPrice: "First trials from $28",
    areas: ["Upper Lips", "Chin", "Sideburns", "Hands", "Toes", "Underarms"],
    image: "/assets/services/diode-small-areas.webp",
  },
  {
    name: "Medium Areas",
    fromPrice: "First trials from $58",
    areas: ["Face", "Half Arms", "Bikini", "Full Brazilian (VIO)", "Abdomen/Chest"],
    image: "/assets/services/diode-medium-areas.webp",
  },
  {
    name: "Large Areas",
    fromPrice: "First trials from $68",
    areas: ["Full Arms", "Half Legs", "Full Legs", "Half Back", "Full Back"],
    image: "/assets/services/diode-large-areas.webp",
  },
];

export const DIODE_PRICING_INTRO = {
  eyebrow: "Transparent Pricing",
  title: "Your Skin. Your Choice.",
  description:
    "Whether you prefer individual sessions or a treatment bundle, enjoy transparent pricing and unlimited shots with every session.",
};

export const DIODE_BUNDLE_FEATURE = {
  title: "One Bundle. Multiple Treatment Areas.",
  description:
    "Enjoy greater flexibility with your diode hair removal bundle. Sessions can be shared across different treatment areas within the same bundle price point.",
  example:
    "For example, a 10-session bundle of the same price point can be used across Full Brazilian (VIO), Abdomen/Chest or Half Legs.",
};

export const DIODE_FINAL_CTA = {
  eyebrow: "Make Smooth Skin Your New Ritual",
  title: "Less Shaving. More Confidence.",
  fromPrice: "First trials from $28.",
  highlightsLine: "Unlimited shots. Integrated cooling technology. Personalised care.",
  locationsLine: "Available at our Ang Mo Kio and Somerset outlets.",
  statement: "No gimmicks. No hard selling. Just real care.",
  ctaLabel: "Book Your Ritual",
};
