import type { FaqItem } from "./diode-faqs";
import type { BodyComparisonRow } from "@/components/site/body-treatment-comparison";

export const THERMALX_HERO = {
  eyebrow: "Advanced Body Contouring",
  title: "ThermalX",
  tagline: "Target. Sculpt. Refine.",
  description:
    "A personalised multi-technology body treatment combining controlled thermal energy, vacuum suction and fascia-focused techniques to support body contouring, skin firmness and targeted body care.",
  firstTrial: "$98",
  usualPrice: "$158",
  duration: "30–45 minutes",
  exploreProLabel: "Explore ThermalX Pro",
};

export const THERMALX_TECH_INTRO = {
  eyebrow: "Multi-Technology Body Care",
  title: "More Than Just Thermal Energy",
  paragraphs: [
    "ThermalX combines four specialised treatment technologies in one personalised body-contouring system.",
    "Rather than relying on a single treatment method, ThermalX allows our therapists to select a combination of thermal energy, vacuum suction and fascia-focused techniques according to your body condition and treatment goals.",
    "The treatment combines controlled warmth and targeted mechanical techniques to address areas of concern while supporting skin firmness, circulation and tissue mobility.",
    "Each session is customised using two to three treatment handles, allowing us to tailor the experience to your individual needs.",
  ],
  features: ["4 Specialised Technologies", "2–3 Handles Per Session", "30–45 Minutes of Personalised Care"],
};

export interface ThermalXHandle {
  number: string;
  name: string;
  image: string;
  description: string;
  focus: string[];
}

export const THERMALX_HANDLES_INTRO = {
  eyebrow: "Precision Meets Personalisation",
  title: "Four Technologies. One Personalised Treatment.",
  description:
    "Every body is different. Our therapists select two to three of the following treatment handles based on your body condition, targeted area and treatment objectives.",
};

export const THERMALX_HANDLES: ThermalXHandle[] = [
  {
    number: "01",
    name: "448kHz CET Thermal Handle",
    image: "/assets/services/handles/thermal-handle.webp",
    description:
      "Controlled radiofrequency thermal energy delivers warmth to targeted tissues, supporting local circulation, skin firmness and body-contouring care.",
    focus: ["Controlled thermal energy", "Skin firmness and elasticity", "Targeted body-contouring support"],
  },
  {
    number: "02",
    name: "Vacuum Suction Handle",
    image: "/assets/services/handles/vacuum-suction-handle.webp",
    description:
      "Controlled suction provides targeted mechanical massage, helping mobilise soft tissue and address the feeling of tightness in selected body areas.",
    focus: ["Soft tissue mobilisation", "Circulation support", "Targeted body massage"],
  },
  {
    number: "03",
    name: "EMS Fascia Knife",
    image: "/assets/services/handles/ems-fascia-knife.webp",
    description:
      "Combines electrical muscle stimulation with fascia-focused massage techniques to support muscle engagement and ease the feeling of tissue tightness.",
    focus: ["Muscle stimulation", "Fascia-focused care", "Muscle tension relief"],
  },
  {
    number: "04",
    name: "Fascia Release Bar",
    image: "/assets/services/handles/fascia-release-bar.webp",
    description:
      "A specialised massage tool designed to work across larger body areas, helping ease muscular tension and improve the feeling of tissue mobility.",
    focus: ["Fascia-focused massage", "Muscle tension relief", "Larger body area treatment"],
  },
];

export const THERMALX_BENEFITS_INTRO = {
  eyebrow: "Targeted Body Refinement",
  title: "Sculpt. Firm. Restore.",
};

export interface ThermalXBenefit {
  title: string;
  copy: string;
}

export const THERMALX_BENEFITS: ThermalXBenefit[] = [
  {
    title: "Targeted Body Contouring",
    copy: "Complements body-contouring routines for selected areas of concern.",
  },
  {
    title: "Skin Firmness & Elasticity",
    copy: "Supports firmer and more supple-looking skin through controlled thermal care.",
  },
  {
    title: "Soft Tissue Mobilisation",
    copy: "Combines targeted massage techniques to address the feeling of tight or restricted tissue.",
  },
  {
    title: "Fascia & Muscle Care",
    copy: "Helps ease the feeling of muscular tension and stiffness.",
  },
  {
    title: "Circulation Support",
    copy: "Combines warmth and mechanical massage to support local circulation.",
  },
  {
    title: "Personalised Body Care",
    copy: "Treatment handles and techniques are selected according to individual body conditions and goals.",
  },
];

export const THERMALX_SUITABLE_FOR = [
  "Stubborn-looking body areas",
  "Loss of skin firmness",
  "Uneven-looking body contours",
  "Tight or tense muscles",
  "Body contouring and maintenance",
  "Complementing an existing slimming programme",
];

export const THERMALX_SUITABILITY_NOTE =
  "Treatment suitability is subject to individual assessment. Results and treatment experiences vary between individuals.";

export const THERMALX_AREAS_INTRO = {
  eyebrow: "Personalised to Your Body",
  title: "Focus Where It Matters",
};

export interface ThermalXArea {
  name: string;
  copy: string;
  image: string | null;
}

export const THERMALX_AREAS: ThermalXArea[] = [
  {
    name: "Tummy",
    copy: "Targeted abdominal body-contouring and skin-firming care.",
    image: null,
  },
  {
    name: "Arms",
    copy: "Focused care for upper-arm contours and skin firmness.",
    image: null,
  },
  {
    name: "Back",
    copy: "Targeted body care combined with fascia-focused techniques.",
    image: null,
  },
  {
    name: "Thighs",
    copy: "Body-contouring support and targeted soft tissue massage.",
    image: null,
  },
];

export const THERMALX_COMPARISON_INTRO = {
  eyebrow: "Find Your Ideal Body Ritual",
  title: "Two Treatments. Different Levels of Care.",
  description:
    "Both ThermalX and ThermalX Pro combine multiple treatment technologies. ThermalX Pro offers an extended treatment experience with an additional specialised DDS/EMS handle for enhanced fascia-focused and muscle stimulation care.",
};

export const THERMALX_COMPARISON_ROWS: BodyComparisonRow[] = [
  {
    aspect: "Treatment focus",
    left: "Personalised body contouring and skin firmness",
    right: "Extended body contouring and enhanced fascia-focused care",
  },
  { aspect: "Available technologies", left: "4 specialised handles", right: "5 specialised handles" },
  { aspect: "448kHz CET thermal handle", left: "Available", right: "Available", checkable: true },
  { aspect: "Vacuum suction handle", left: "Available", right: "Available", checkable: true },
  { aspect: "EMS fascia knife", left: "Available", right: "Available", checkable: true },
  { aspect: "Fascia release bar", left: "Available", right: "Available", checkable: true },
  { aspect: "DDS/EMS handle", left: "Not included", right: "Included", checkable: true },
  {
    aspect: "Handles used per session",
    left: "2–3 selected handles",
    right: "3 handles, including DDS/EMS",
  },
  { aspect: "Thermal care", left: "Available", right: "Available", checkable: true },
  {
    aspect: "Fascia-focused care",
    left: "Customised",
    right: "Enhanced with additional DDS/EMS technology",
  },
  { aspect: "Treatment areas", left: "Tummy, arms, back, thighs", right: "Tummy, back, thighs + buttocks" },
  { aspect: "Duration", left: "30–45 minutes", right: "45–60 minutes" },
  { aspect: "First trial", left: "$98", right: "$118" },
  { aspect: "Usual price", left: "$158", right: "$198" },
];

export const THERMALX_LEFT_PANEL = {
  title: "Choose ThermalX if:",
  copy: "You are looking for a personalised body-contouring treatment with flexible handle selection, targeted thermal care and skin-firming support.",
  ctaLabel: "Book ThermalX — $98",
  ctaHref: "#pricing",
};

export const THERMALX_RIGHT_PANEL = {
  title: "Choose ThermalX Pro if:",
  copy: "You prefer a longer treatment experience with additional DDS/EMS technology and greater emphasis on fascia-focused care and muscle stimulation.",
  ctaLabel: "Explore ThermalX Pro — $118",
  ctaHref: "/services/slimming/thermalx-pro",
};

export const THERMALX_RESULTS_INTRO = {
  eyebrow: "Real Customers. Real Journeys.",
  title: "Body Contouring, Personalised.",
};

export const THERMALX_RESULTS_DISCLAIMER =
  "Actual customer photographs. Individual results vary depending on body condition, lifestyle and treatment frequency. ThermalX is not a substitute for medical weight management.";

export const THERMALX_FAQS: FaqItem[] = [
  {
    question: "What is the difference between ThermalX and ThermalX Pro?",
    answer:
      "ThermalX uses two to three selected handles from four available technologies. ThermalX Pro offers a longer treatment duration and uses three handles, including an additional specialised DDS/EMS handle for enhanced fascia-focused care and muscle stimulation.",
  },
  {
    question: "Will all four handles be used during my ThermalX session?",
    answer:
      "No. Our therapists select two to three handles based on your treatment area, body condition and individual goals.",
  },
  {
    question: "Is the treatment painful?",
    answer:
      "You may experience warmth, suction, massage pressure or muscle stimulation depending on the handles selected. Treatment intensity is adjusted according to your comfort and suitability. Inform your therapist immediately if you experience excessive heat or discomfort.",
  },
  {
    question: "Does ThermalX help with skin tightening?",
    answer:
      "Controlled thermal energy is incorporated to support skin firmness and elasticity. Individual results may vary.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "Treatment frequency depends on your body condition and individual goals. Our therapists will recommend a suitable treatment plan following an assessment, without any obligation to purchase a package.",
  },
  {
    question: "Can I combine ThermalX with other body treatments?",
    answer:
      "Yes, subject to individual suitability. ThermalX may complement Herbal Slim or other suitable body treatments as part of a personalised body-contouring programme.",
  },
  {
    question: "Is there any downtime?",
    answer:
      "Downtime is generally minimal, although temporary redness, warmth, tenderness or bruising may occur depending on the techniques used and individual sensitivity.",
  },
  {
    question: "Who should avoid ThermalX?",
    answer:
      "Customers who are pregnant, have implanted electronic devices, relevant metal implants, impaired skin sensation, active skin conditions or relevant medical conditions should inform their therapist before booking. Suitability must be assessed before treatment.",
  },
];

export const THERMALX_FINAL_CTA = {
  title: "Your Body. Your Goals. Your Ritual.",
  description:
    "Discover a personalised approach to body contouring in a comfortable, welcoming and pressure-free environment.",
  primaryCtaLabel: "Book Your ThermalX Trial — $98",
  secondaryCtaLabel: "Explore ThermalX Pro",
  statement: "No gimmicks. No hard selling. Just real care.",
};
