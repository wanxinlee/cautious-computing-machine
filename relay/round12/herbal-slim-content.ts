import type { FaqItem } from "./diode-faqs";

export const HERBAL_HERO = {
  eyebrow: "Signature Body Ritual",
  title: "Herbal Slim",
  tagline: "Traditional Herbal Care. Modern Body Wellness.",
  description:
    "A warm herbal compress ritual rooted in traditional body care, combining heat, targeted massage and herbal infusion to support circulation and ease the feeling of puffiness and water retention.",
  firstTrial: "$108",
  usualPrice: "$198",
  duration: "90 min",
};

export const HERBAL_INTRO = {
  eyebrow: "The Herbal Slim Ritual",
  title: "Discover Our Signature Herbal Treatment",
  paragraphs: [
    "Herbal Slim draws on a traditional herbal body care approach: warmed herbal compresses are worked into the body with a firm, deliberate massage technique, then wrapped to hold the warmth in.",
    "The combination of heat, pressure and herbal infusion is designed to support circulation and ease the feeling of tightness and water retention, while the massage itself offers a genuinely relaxing, hands-on experience.",
    "Unlike machine-based body treatments, Herbal Slim relies entirely on warmth, pressure and time, a gentler, more traditional path to feeling lighter and more comfortable in your body.",
  ],
  complementaryNote:
    "Herbal Slim is often paired with ThermalX as part of a complete body care programme.",
};

export interface HerbalBenefit {
  title: string;
  copy: string;
}

export const HERBAL_BENEFITS: HerbalBenefit[] = [
  {
    title: "Supports Circulation",
    copy: "The warmth and massage technique are designed to support circulation in areas that are prone to feeling tight or puffy.",
  },
  {
    title: "Eases Water Retention",
    copy: "Many customers describe feeling lighter and less puffy after a session, particularly around the tummy and waist.",
  },
  {
    title: "A Traditional, Machine-Free Technique",
    copy: "No devices or needles, just warmed herbal compresses, firm massage and time, in the traditional way.",
  },
  {
    title: "A Genuinely Relaxing Experience",
    copy: "The steady warmth and rhythmic massage make this one of our more soothing body rituals, alongside its physical benefits.",
  },
  {
    title: "Eases Period-Related Discomfort",
    copy: "The warming technique is often used to help ease general tummy discomfort around the monthly cycle.",
  },
  {
    title: "A Gentle Entry Point to Body Care",
    copy: "Herbal Slim's gentle, non-invasive approach makes it a comfortable first body treatment for those new to the category.",
  },
];

export const HERBAL_SUITABLE_FOR = [
  "General tummy bloating or a feeling of puffiness",
  "Water retention after travel, salty meals or prolonged sitting",
  "Period-related tummy discomfort",
  "A preference for gentle, machine-free body treatments",
  "First-time body treatment customers easing in gently",
  "Those seeking a relaxing, hands-on ritual alongside physical benefits",
];

export const HERBAL_SUITABILITY_NOTE =
  "Herbal Slim is a wellness and relaxation treatment. It is not a medical treatment and is not intended to diagnose, treat or cure any medical condition. Please let your therapist know if you are pregnant, have any skin conditions, or have any health concerns before your session.";

export interface HerbalStep {
  step: string;
  title: string;
  copy: string;
  image: string | null;
}

export const HERBAL_STEPS: HerbalStep[] = [
  {
    step: "01",
    title: "Personalised Consultation",
    copy: "We begin with a short consultation to understand your concerns and check your suitability for the treatment.",
    image: null,
  },
  {
    step: "02",
    title: "Herbal Application",
    copy: "A warmed herbal compress is prepared and applied to the treatment area, with heat carefully checked for your comfort.",
    image: "/assets/services/herbal-slim-treatment.webp",
  },
  {
    step: "03",
    title: "Targeted Massage",
    copy: "Your therapist works the warmed compress into the area with a firm, rhythmic massage technique.",
    image: null,
  },
  {
    step: "04",
    title: "Herbal Body Wrap",
    copy: "The area is wrapped to hold the warmth in, allowing the herbal infusion and heat to continue working during the final stage.",
    image: "/assets/services/herbal-wrap.webp",
  },
];

export const HERBAL_RESULTS_DISCLAIMER =
  "Individual results vary from person to person. These photographs are of real Herbal Slim customers, shared with their consent. Herbal Slim is not a substitute for medical weight management.";

export const HERBAL_SLIM_FAQS: FaqItem[] = [
  {
    question: "How is Herbal Slim different from your other body treatments?",
    answer:
      "Herbal Slim is entirely machine-free: it relies on a warmed herbal compress, hands-on massage and a wrap, rather than devices like ThermalX's heat technology or Power Sculpt's muscle stimulation. It's our most traditional body ritual.",
  },
  {
    question: "Will Herbal Slim help me lose weight?",
    answer:
      "Herbal Slim is designed to support circulation and ease the feeling of water retention and puffiness. It is not a weight-loss treatment and is not a substitute for medical weight management. For body-contouring or weight-management goals, our therapists can recommend a more suitable treatment during your consultation.",
  },
  {
    question: "How many sessions will I need?",
    answer:
      "Many customers start with a single trial session to experience the treatment, then move to a course of 6 to 8 sessions for more visible, lasting results. Your therapist can recommend a suitable course after your first visit.",
  },
  {
    question: "Is the treatment painful?",
    answer:
      "The massage technique is firm but should never be painful. The herbal compress is kept at a comfortable warmth throughout, and your therapist will always check in with you and adjust the pressure and heat to your comfort.",
  },
  {
    question: "Can I combine Herbal Slim with ThermalX?",
    answer:
      "Yes. Herbal Slim is often paired with ThermalX as part of a complete body care programme. The two treatments use different techniques and can complement each other well. Ask your therapist about building a combined programme.",
  },
  {
    question: "Are there any reasons I shouldn't book Herbal Slim?",
    answer:
      "Herbal Slim may not be suitable during pregnancy, with certain skin conditions, or with some health conditions. Please let us know about any health concerns when booking, and your therapist will confirm your suitability before your session.",
  },
  {
    question: "How should I care for myself after a session?",
    answer:
      "Drink plenty of water after your treatment, and avoid very hot showers or baths for a few hours while your skin settles. Most customers feel comfortable returning to normal activities straight away.",
  },
];

export const HERBAL_FINAL_CTA = {
  title: "Make Body Care Your Ritual.",
  description:
    "Experience the traditional warmth of Herbal Slim for yourself. Book your trial session today.",
  ctaLabel: "Book Your Herbal Slim Trial, $108",
  statement: "No gimmicks. No hard selling. Just real care.",
};
