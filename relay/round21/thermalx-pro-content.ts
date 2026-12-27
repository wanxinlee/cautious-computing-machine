import type { FaqItem } from "./diode-faqs";
import type { BodyComparisonRow } from "@/components/site/body-treatment-comparison";

export const THERMALX_PRO_HERO = {
  eyebrow: "Advanced Body Contouring",
  title: "ThermalX Pro",
  tagline: "Sculpt. Firm. Release.",
  description:
    "An enhanced body-contouring experience combining advanced thermal technology, fascia-focused techniques and DDS muscle stimulation for more comprehensive body care.",
  firstTrial: "$118",
  usualPrice: "$198",
  duration: "45–60 minutes",
  handlesNote: "3 specialised treatment handles per session",
};

export const THERMALX_PRO_UPGRADE_INTRO = {
  eyebrow: "The ThermalX Upgrade",
  title: "More Than Just Body Sculpting",
  paragraphs: [
    "ThermalX Pro builds upon the original ThermalX treatment by incorporating additional DDS/EMS technology and a longer treatment duration.",
    "Unlike ThermalX, every ThermalX Pro session includes three specialised handles, with the DDS handle incorporated as a standard part of the treatment. The remaining two handles are selected by our therapists according to the customer's treatment area and individual concerns.",
    "The treatment combines targeted body contouring, thermal care, skin-firming support and fascia-focused techniques in one comprehensive session.",
  ],
};

export const THERMALX_PRO_BENEFITS_INTRO = {
  eyebrow: "Multi-Dimensional Body Care",
  title: "Sculpt. Firm. Release. Restore.",
};

export interface ThermalXProBenefit {
  title: string;
  copy: string;
}

export const THERMALX_PRO_BENEFITS: ThermalXProBenefit[] = [
  {
    title: "Targeted Body Contouring",
    copy: "Supports the appearance of more defined body contours in targeted areas.",
  },
  {
    title: "Enhanced Fascia-Focused Care",
    copy: "Helps release areas of muscular tightness and tension through specialised techniques.",
  },
  {
    title: "Skin Firmness & Elasticity",
    copy: "Thermal technology supports firmer and more supple-looking skin.",
  },
  {
    title: "Muscle Stimulation",
    copy: "Additional DDS/EMS technology provides targeted electrical muscle stimulation.",
  },
  {
    title: "Circulation & Relaxation",
    copy: "Combines warmth and massage techniques to promote relaxation and support local circulation.",
  },
  {
    title: "Personalised Treatment",
    copy: "Three specialised handles selected to complement individual body concerns, always including DDS.",
  },
];

export interface ThermalXProHandle {
  number: string;
  name: string;
  image: string;
  description: string;
  exclusive?: boolean;
}

export const THERMALX_PRO_HANDLES_INTRO = {
  eyebrow: "Advanced Treatment Technology",
  title: "Five Technologies. One Personalised Ritual.",
  note: "Every ThermalX Pro session incorporates three specialised handles, including DDS/EMS. The remaining two are selected according to your individual treatment needs.",
};

export const THERMALX_PRO_HANDLES: ThermalXProHandle[] = [
  {
    number: "01",
    name: "448kHz CET Thermal Handle",
    image: "/assets/services/handles/thermal-handle.webp",
    description: "Controlled thermal energy for targeted body care and skin-firming support.",
  },
  {
    number: "02",
    name: "Vacuum Suction Handle",
    image: "/assets/services/handles/vacuum-suction-handle.webp",
    description: "Supports targeted soft tissue massage and local circulation.",
  },
  {
    number: "03",
    name: "EMS Fascia Knife",
    image: "/assets/services/handles/ems-fascia-knife.webp",
    description:
      "Combines electrical stimulation with fascia-focused massage techniques to help relieve tension.",
  },
  {
    number: "04",
    name: "Fascia Release Bar",
    image: "/assets/services/handles/fascia-release-bar.webp",
    description: "Targets larger muscle groups and areas of tightness, particularly the back and thighs.",
  },
  {
    number: "05",
    name: "DDS/EMS Handle",
    image: "/assets/services/handles/dds-handle.webp",
    description:
      "Provides targeted electrical muscle stimulation to complement body contouring, muscle relaxation and fascia-focused care.",
    exclusive: true,
  },
];

export const THERMALX_PRO_AREAS_INTRO = {
  eyebrow: "Personalised to Your Body",
  title: "Focus Where It Matters",
};

export interface ThermalXProArea {
  name: string;
  copy: string;
  image: string | null;
}

export const THERMALX_PRO_AREAS: ThermalXProArea[] = [
  {
    name: "Tummy",
    copy: "Targeted abdominal contouring and skin-firming care.",
    image: null,
  },
  {
    name: "Back",
    copy: "Body-contouring support combined with fascia-focused techniques to address areas of tightness.",
    image: null,
  },
  {
    name: "Thighs + Buttocks",
    copy: "Targeted lower-body contouring, skin-firming support and soft tissue massage.",
    image: null,
  },
];

export const THERMALX_PRO_COMPARISON_INTRO = {
  eyebrow: "Find Your Perfect Ritual",
  title: "Which ThermalX Treatment Is Right for You?",
};

export const THERMALX_PRO_COMPARISON_ROWS: BodyComparisonRow[] = [
  {
    aspect: "Treatment focus",
    left: "Targeted body contouring and skin firmness",
    right: "Enhanced body contouring and fascia-focused care",
  },
  { aspect: "Available technologies", left: "4", right: "5" },
  { aspect: "Handles per session", left: "2–3", right: "3, including DDS/EMS" },
  { aspect: "DDS/EMS technology", left: "Not included", right: "Included", checkable: true },
  { aspect: "Duration", left: "30–45 minutes", right: "45–60 minutes" },
  { aspect: "Treatment areas", left: "Tummy, arms, back, thighs", right: "Tummy, back, thighs + buttocks" },
  { aspect: "First trial", left: "$98", right: "$118" },
  { aspect: "Usual price", left: "$158", right: "$198" },
];

export const THERMALX_PRO_LEFT_PANEL = {
  title: "Choose ThermalX if:",
  copy: "You are looking for a personalised body-contouring treatment with flexible handle selection, targeted thermal care and skin-firming support.",
  ctaLabel: "Explore ThermalX — $98",
  ctaHref: "/services/slimming/thermalx",
};

export const THERMALX_PRO_RIGHT_PANEL = {
  title: "Choose ThermalX Pro if:",
  copy: "You prefer a longer treatment experience with additional DDS/EMS technology and greater emphasis on fascia-focused care and muscle stimulation.",
  ctaLabel: "Book ThermalX Pro — $118",
  ctaHref: "#pricing",
};

export const THERMALX_PRO_SUITABLE_FOR = [
  "Stubborn areas of body fullness",
  "Loss of skin firmness",
  "Uneven-looking body contours",
  "Muscular tightness and tension",
  "Those seeking a more comprehensive body-contouring experience",
  "Existing ThermalX customers looking to upgrade their treatment",
];

export const THERMALX_PRO_SUITABILITY_NOTE =
  "ThermalX Pro is also available to first-time customers, subject to individual suitability assessment.";

export const THERMALX_PRO_SAFETY_NOTE =
  "Customers who are pregnant, have implanted electronic medical devices, relevant medical conditions or recent surgery should inform their therapist before treatment. Suitability must be assessed before proceeding.";

export const THERMALX_PRO_FAQS: FaqItem[] = [
  {
    question: "How is ThermalX Pro different from ThermalX?",
    answer:
      "ThermalX Pro includes additional DDS/EMS technology, three specialised handles per session and a longer treatment duration for more comprehensive body care.",
  },
  {
    question: "Can I try ThermalX Pro without trying ThermalX first?",
    answer:
      "Yes. Our therapists will assess your concerns and suitability before recommending the appropriate treatment.",
  },
  {
    question: "Are all five handles used in every session?",
    answer: "No. Three handles are used per session, always including DDS/EMS.",
  },
  {
    question: "What does the treatment feel like?",
    answer:
      "Depending on the selected handles, customers may experience warmth, massage pressure and electrical muscle stimulation. Intensity is adjusted according to individual comfort and suitability.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "This varies depending on your individual concerns, body condition and treatment goals. Our therapists will provide personalised recommendations without any obligation to purchase a package.",
  },
  {
    question: "Is there any downtime?",
    answer:
      "Experiences vary. Temporary redness, warmth or tenderness may occur depending on the techniques used.",
  },
];

export const THERMALX_PRO_FINAL_CTA = {
  title: "Elevate Your Body Ritual",
  firstTrial: "$118",
  usualPrice: "$198",
  locationsLine: "Available at Ang Mo Kio and Somerset.",
  statement: "No hard selling. No pressure. Personalised care.",
  ctaLabel: "Book Your ThermalX Pro Trial",
};
