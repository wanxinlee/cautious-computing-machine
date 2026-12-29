import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion } from "motion/react";

import { Reveal } from "./cta-buttons";

const HIGHLIGHTS = [
  "Personalised Treatment Recommendations",
  "No Hard Selling",
  "Two Singapore Studios",
];

export function About() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="about" className="bg-ivory py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-5 md:grid-cols-2 md:gap-16 md:px-8">
        <Reveal>
          <h2 className="font-display text-4xl leading-[1.05] text-cocoa md:text-5xl">
            Quiet luxury.
            <br />
            Real care.
          </h2>
          <p className="mt-6 max-w-md text-base leading-relaxed text-espresso/90">
            The Beauty Ritual is a Singapore beauty and wellness destination built
            around thoughtful treatments and honest guidance, never pressure.
          </p>

          <ul className="mt-8 space-y-3 border-t border-blush pt-6">
            {HIGHLIGHTS.map((highlight) => (
              <li key={highlight} className="flex items-center gap-3">
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 flex-none text-copper"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden
                >
                  <path d="M5 12.5l4.5 4.5L19 7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                <span className="text-sm font-medium text-espresso">{highlight}</span>
              </li>
            ))}
          </ul>

          <Link
            to="/about"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-espresso hover:text-copper"
          >
            Read our full story
            <span aria-hidden>&rarr;</span>
          </Link>
        </Reveal>

        <div className="relative">
          <motion.div
            initial={reduceMotion ? false : { clipPath: "inset(0 0 100% 0)" }}
            whileInView={{ clipPath: "inset(0 0 0% 0)" }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="aspect-[4/5] overflow-hidden rounded-2xl md:translate-y-6"
          >
            <img
              src="/assets/about.webp"
              alt="A sunlit treatment room at The Beauty Ritual"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
          <Reveal delay={0.15}>
            <div className="absolute -bottom-6 -left-6 hidden max-w-[220px] rounded-xl border border-blush bg-cream/95 p-5 shadow-[0_18px_40px_-24px_rgba(91,57,43,0.35)] md:block">
              <p className="font-script italic text-2xl text-copper">Transformation starts here</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
