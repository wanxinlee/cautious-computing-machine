import type { FaqItem } from "./diode-faqs";

export const INTENSIVE_SLIM_HERO = {
  eyebrow: "The Beauty Ritual \u00b7 Featured Body Programme",
  title: "Intensive Slim",
  heading: "A More Focused Approach to Body Transformation.",
  tagline: "Targeted body contouring. Thermal care. Personalised treatment planning.",
  paragraphs: [
    "Our Intensive Slim Programme takes a more comprehensive approach to body contouring, combining targeted thermal technology with personalised multi-area treatment planning.",
    "Designed for customers looking to work towards their overall slimming and body-contouring goals, each session focuses on selected areas of concern, with the option to treat two areas in a single visit.",
  ],
  highlights: [
    "448kHz thermal technology",
    "Personalised multi-area treatment",
    "Two-area treatment recommended",
  ],
  pricingOptions: [
    { label: "Single Area", firstTrial: "$158", usualPrice: "$198", recommended: false },
    { label: "Two Areas", firstTrial: "$288", usualPrice: "$358", recommended: true },
  ],
  primaryCtaLabel: "Book Your Intensive Slim Trial",
  secondaryCtaLabel: "Discover the Programme",
};

export const INTENSIVE_SLIM_DIFFERENCE_INTRO = {
  eyebrow: "Beyond Single-Area Body Care",
  title: "A More Comprehensive Body Ritual.",
  description:
    "Intensive Slim is designed for customers seeking a more structured approach to their body-contouring journey. By combining targeted thermal care with personalised treatment planning, the programme allows us to focus on multiple areas of concern while complementing a balanced lifestyle.",
};

export interface IntensiveSlimBenefit {
  key: string;
  title: string;
  copy: string;
}

export const INTENSIVE_SLIM_BENEFITS: IntensiveSlimBenefit[] = [
  {
    key: "targeted",
    title: "Targeted Body Contouring",
    copy: "Focused treatment of selected areas to support body-contouring goals.",
  },
  {
    key: "thermal",
    title: "448kHz Thermal Technology",
    copy: "Controlled thermal care delivers warmth to the selected treatment area.",
  },
  {
    key: "perspiration",
    title: "Perspiration-Focused Thermal Care",
    copy: "The warming treatment experience may encourage perspiration during the session.",
  },
  {
    key: "firmness",
    title: "Skin Firmness Support",
    copy: "Complements body-contouring care with a focus on firmer-looking skin.",
  },
  {
    key: "multiarea",
    title: "Multi-Area Treatment",
    copy: "Allows customers to address more than one area of concern during a single visit.",
  },
  {
    key: "progress",
    title: "Personalised Progress Review",
    copy: "Treatment planning is adapted according to individual concerns, comfort and progress.",
  },
];

export const INTENSIVE_SLIM_AREAS_INTRO = {
  eyebrow: "Personalised to Your Body",
  title: "Focus Where It Matters.",
};

export interface IntensiveSlimArea {
  name: string;
  copy: string;
  image: string | null;
}

export const INTENSIVE_SLIM_AREAS: IntensiveSlimArea[] = [
  {
    name: "Tummy",
    copy: "Focused abdominal body-contouring and skin-firming care.",
    image: null,
  },
  {
    name: "Back",
    copy: "Targeted care for the back and waistline to complement overall body-contouring goals.",
    image: null,
  },
  {
    name: "Thighs",
    copy: "Focused lower-body contouring and skin-conditioning care.",
    image: null,
  },
];

export const INTENSIVE_SLIM_RECOMMENDATION_INTRO = {
  eyebrow: "Our Recommended Approach",
  title: "Two Areas. A More Complete Approach.",
  description:
    "While customers can choose to treat a single area, our recommended two-area approach allows us to address multiple concerns within the same appointment.",
};

export const INTENSIVE_SLIM_SINGLE_OPTION = {
  label: "Single-Area Treatment",
  points: [
    "Focuses on one selected area.",
    "Suitable for customers with a specific area of concern.",
    "30\u201350 minutes.",
  ],
  firstTrial: "$158",
  usualPrice: "$198",
};

export const INTENSIVE_SLIM_TWO_AREA_OPTION = {
  label: "Two-Area Treatment",
  recommendedLabel: "Recommended",
  points: [
    "Focuses on two selected areas in one visit.",
    "A more comprehensive body-contouring approach.",
    "Suitable for customers with multiple areas of concern.",
    "Approximately 60\u2013100 minutes.",
  ],
  firstTrial: "$288",
  usualPrice: "$358",
};

export const INTENSIVE_SLIM_COMBINATIONS = ["Tummy + Back", "Tummy + Thighs", "Back + Thighs"];

export const INTENSIVE_SLIM_DEDUCTION_NOTE =
  "Each Intensive Slim session covers one treatment area. When two areas are treated during the same visit, two sessions will be utilised from your programme bundle.";

export const INTENSIVE_SLIM_RESULTS_INTRO = {
  eyebrow: "The Intensive Slim Experience",
  title: "Every Body Has Its Own Journey.",
  description:
    "Every customer's starting point, lifestyle and body-contouring goals are different. Our approach focuses on personalised care, consistent treatment and realistic expectations.",
};

export const INTENSIVE_SLIM_RESULTS_DISCLAIMER =
  "Individual results vary depending on body composition, lifestyle, treatment consistency and other individual factors.";

export const INTENSIVE_SLIM_PROGRAMME_INTRO = {
  eyebrow: "Invest in Your Body Ritual",
  title: "Your Goals. Your Programme.",
  description:
    "Whether you are experiencing Intensive Slim for the first time or looking to establish a consistent body-care routine, choose a programme that complements your individual goals.",
};

export const INTENSIVE_SLIM_BUNDLES = [
  { label: "10 Sessions", price: "$1,688" },
  { label: "15 Sessions", price: "$2,288" },
];

export const INTENSIVE_SLIM_PROGRAMME_NOTES = [
  "Each session covers one treatment area.",
  "Two treatment areas in one visit utilise two sessions.",
  "Treatment areas: tummy, back and thighs.",
  "Treatment duration: 30\u201350 minutes per area.",
  "Treatment planning is personalised according to individual suitability.",
];

export const INTENSIVE_SLIM_PROGRAMME_CTA_LABEL = "Enquire About Your Programme";
export const INTENSIVE_SLIM_PROGRAMME_REASSURANCE = "No hard selling. No pressure to commit.";

export const INTENSIVE_SLIM_FAQS: FaqItem[] = [
  {
    question: "How is Intensive Slim different from ThermalX and ThermalX Pro?",
    answer:
      "ThermalX and ThermalX Pro focus on targeted-area body contouring, skin firmness and fascia-focused care. Intensive Slim takes a more programme-focused approach, combining thermal care with personalised treatment planning across one or more areas of concern as part of a broader body-contouring journey.",
  },
  {
    question: "Why do you recommend two areas per visit?",
    answer:
      "Treating two areas allows us to address multiple areas of concern within the same appointment, offering a more comprehensive approach to your body-contouring goals.",
  },
  {
    question: "Can I choose only one treatment area?",
    answer:
      "Yes. Customers may choose a single treatment area or opt for our recommended two-area treatment.",
  },
  {
    question: "Which areas can be treated?",
    answer: "The available treatment areas are the tummy, back and thighs.",
  },
  {
    question: "How long does each session take?",
    answer: "Approximately 30\u201350 minutes per treatment area, depending on the treatment plan.",
  },
  {
    question: "Will I perspire during the treatment?",
    answer:
      "The thermal component encourages perspiration. The amount of perspiration varies between individuals.",
  },
  {
    question: "Does the treatment hurt?",
    answer:
      "You may experience warmth during the thermal treatment. Your therapist will monitor your comfort and adjust the treatment according to your individual tolerance. Inform your therapist immediately if you experience excessive heat, pain or discomfort.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "The recommended number of sessions varies according to individual goals, body composition, suitability and response to treatment. Our therapists will discuss an appropriate programme with you after your initial assessment.",
  },
  {
    question: "Will Intensive Slim help me lose weight?",
    answer:
      "Intensive Slim is designed to support your overall body-contouring goals as part of a broader, balanced lifestyle, including a healthy diet. It is not a substitute for medically supervised weight management, and individual results vary.",
  },
  {
    question: "How are programme sessions deducted?",
    answer:
      "Each session covers one treatment area. If you choose to treat two areas during the same visit, two sessions will be deducted from your programme bundle.",
  },
  {
    question: "Is Intensive Slim suitable for everyone?",
    answer:
      "Suitability is assessed individually. Customers who are pregnant, have implanted electronic devices, impaired heat sensation or relevant medical conditions should inform our team before booking. Medical clearance may be required.",
  },
];

export const INTENSIVE_SLIM_FINAL_CTA = {
  eyebrow: "Begin Your Body Ritual",
  title: "A More Personal Approach to Body Confidence.",
  description:
    "Start with an Intensive Slim trial and discover a treatment approach tailored to your body, your concerns and your goals.",
  fromPriceLine: "First trials from $158.",
  twoAreaLine: "Recommended two-area experience: $288.",
  locationsLine: "Available at our Ang Mo Kio and Somerset outlets.",
  statement: "No gimmicks. No hard selling. Just real care.",
  ctaLabel: "Book Your Intensive Slim Trial",
};
