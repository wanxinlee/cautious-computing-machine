import type { FaqItem } from "./diode-faqs";

export const PRO_SLIM_HERO = {
  eyebrow: "Personalised Body Care",
  title: "Pro Slim",
  tagline: "A Different Approach to Your Body Ritual",
  description:
    "Discover our airjet-based peptide treatment, designed as a complementary option within a personalised body-care routine.",
  priceLine: "$158 per vial",
  priceNote: "Minimum 2 vials per session ($316).",
  ctaLabel: "Enquire About Pro Slim",
};

export const PRO_SLIM_UNDERSTANDING = {
  eyebrow: "Airjet Technology",
  title: "An Innovative Approach to Body Care",
  paragraphs: [
    "Pro Slim uses a specialised airjet device to administer a peptide formulation without a conventional metal needle.",
    "The treatment is positioned as a complementary option rather than a replacement for balanced nutrition, regular exercise or medically supervised weight management.",
  ],
};

export const PRO_SLIM_APPROACH_INTRO = {
  eyebrow: "Complement Your Body Journey",
  title: "Designed Around Your Individual Needs",
};

export interface ProSlimCharacteristic {
  key: string;
  title: string;
  copy: string;
}

export const PRO_SLIM_CHARACTERISTICS: ProSlimCharacteristic[] = [
  {
    key: "needlefree",
    title: "Needle-Free Airjet Technology",
    copy: "Uses an airjet delivery system instead of a conventional metal needle.",
  },
  {
    key: "assessment",
    title: "Individual Assessment",
    copy: "Suitability is assessed before proceeding with treatment.",
  },
  {
    key: "complementary",
    title: "Complementary Body Care",
    copy: "May be considered alongside an existing body-care routine, subject to suitability.",
  },
  {
    key: "guidance",
    title: "Personalised Guidance",
    copy: "Recommendations are based on individual concerns rather than a one-size-fits-all approach.",
  },
];

export const PRO_SLIM_FAQS: FaqItem[] = [
  {
    question: "Does Pro Slim involve needles?",
    answer: "Pro Slim uses an airjet (needle free) delivery device.",
  },
  {
    question: "How much does Pro Slim cost?",
    answer: "Pro Slim is priced at $158 per vial, with a minimum of two vials per session.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "Suitability and any further treatment recommendations depend on individual circumstances and appropriate professional assessment.",
  },
  {
    question: "Can I combine Pro Slim with other body treatments?",
    answer:
      "Yes, for the best results it's best to combine with other treatments such as Herbal Slim or ThermalX.",
  },
  {
    question: "Is Pro Slim a replacement for diet and exercise?",
    answer:
      "No. Pro Slim should not replace balanced nutrition, regular physical activity or appropriate medical care.",
  },
];

export const PRO_SLIM_FINAL_CTA = {
  title: "Your Body Journey, Your Way.",
  priceLine: "$158 per vial",
  priceNote: "Minimum 2 vials per session",
  locationsLine: "Available at Ang Mo Kio and Somerset.",
  statement: "Personalised guidance. No hard selling. No pressure.",
  ctaLabel: "Enquire About Pro Slim",
};
