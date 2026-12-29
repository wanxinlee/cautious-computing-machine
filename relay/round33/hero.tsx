import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

import { BookRitualButton, ViewServicesLink } from "./cta-buttons";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const glowY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[78vh] items-center overflow-hidden bg-ivory md:min-h-[80vh]"
    >
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { y: imageY }}
        className="absolute inset-0 -top-[10%] h-[120%] w-full"
      >
        <img
          src="/assets/hero.webp"
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-ivory via-ivory/75 to-transparent md:via-ivory/55"
      />
      <motion.div
        aria-hidden
        style={reduceMotion ? undefined : { y: glowY }}
        className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-champagne/40 blur-3xl"
      />

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-28 md:px-8">
        <p className="text-xs font-semibold tracking-[0.18em] text-copper uppercase">
          The Beauty Ritual, Singapore
        </p>
        <h1 className="mt-4 max-w-xl font-display text-5xl leading-[1.04] text-cocoa md:text-6xl">
          Beauty begins with a ritual
        </h1>
        <p className="mt-6 max-w-md text-base leading-relaxed text-espresso/90">
          No gimmicks. No hard selling. Just real results.
        </p>
        <p className="mt-3 max-w-md text-sm tracking-wide text-taupe">
          Facial &middot; Lash &middot; Slimming &middot; Head Spa &middot; Diode Hair Removal
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-6">
          <BookRitualButton />
          <ViewServicesLink />
        </div>
      </div>
    </section>
  );
}
