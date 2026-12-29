import { useRef } from "react";
import type { MouseEvent, ReactNode } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "motion/react";

// Every booking click across the site goes to the salon's Fresha booking
// page — there is no on-site booking flow to send it to instead.
export const BOOKING_URL = "https://www.fresha.com/providers/the-beauty-ritual-studio-ruia050y";

/**
 * Book Your Ritual — the ONE pill on the page (primary booking intent).
 * Nav, hero and footer all render this exact component so the label, garment
 * and interaction stay identical everywhere the same intent appears. Always
 * opens the salon's Fresha booking page in a new tab.
 */
export function BookRitualButton({
  href = BOOKING_URL,
  label = "Book Your Ritual",
  className = "",
}: {
  href?: string;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.4 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.4 });

  function handleMove(event: MouseEvent<HTMLAnchorElement>) {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * 0.3);
    y.set((event.clientY - (rect.top + rect.height / 2)) * 0.45);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={reduceMotion ? undefined : { x: springX, y: springY }}
      className={
        "inline-flex items-center justify-center rounded-full bg-gradient-to-r from-copper to-bronze px-7 py-3 text-sm font-semibold tracking-wide text-ivory shadow-[0_10px_28px_-14px_rgba(91,57,43,0.6)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(91,57,43,0.7)] " +
        className
      }
    >
      {label}
    </motion.a>
  );
}

/**
 * View Services — hero secondary CTA. A short route line draws in on hover
 * and the arrowhead travels along it toward the label.
 */
export function ViewServicesLink({
  href = "#services",
  label = "View Services",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      className="group inline-flex items-center gap-3 text-sm font-semibold tracking-wide text-espresso"
    >
      <span className="relative flex h-5 w-10 items-center">
        <span className="absolute inset-y-1/2 left-0 h-px w-0 -translate-y-1/2 bg-espresso transition-[width] duration-500 ease-out group-hover:w-8" />
        <svg
          viewBox="0 0 24 24"
          className="absolute top-1/2 left-0 h-3.5 w-3.5 -translate-y-1/2 text-espresso transition-transform duration-500 ease-out group-hover:translate-x-7"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.6}
        >
          <path d="M4 12h15M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      {label}
    </a>
  );
}

/**
 * Discover the Ritual — identical on all five service cells. Four small
 * corner brackets close in around the label like a viewfinder on hover.
 */
export function DiscoverRitualLink({
  href = "#contact",
  label = "Discover the Ritual",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <a
      href={href}
      className="group relative inline-flex items-center px-2.5 py-1.5 text-xs font-semibold tracking-[0.08em] text-espresso uppercase"
    >
      <span
        aria-hidden
        className="absolute top-0 left-0 h-2.5 w-2.5 border-t border-l border-copper opacity-0 transition-all duration-300 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="absolute top-0 right-0 h-2.5 w-2.5 border-t border-r border-copper opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b border-l border-copper opacity-0 transition-all duration-300 ease-out group-hover:-translate-x-0.5 group-hover:translate-y-0.5 group-hover:opacity-100"
      />
      <span
        aria-hidden
        className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r border-b border-copper opacity-0 transition-all duration-300 ease-out group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:opacity-100"
      />
      {label}
    </a>
  );
}

/**
 * Browse Products — the quietest CTA on the page. On hover the label
 * characters ease apart and a small arrow glides through the gap.
 */
export function BrowseProductsLink({
  href = "#shop",
  label = "Browse Products",
}: {
  href?: string;
  label?: string;
}) {
  return (
    <a href={href} className="group inline-flex items-center text-sm font-medium text-taupe">
      <span className="inline-flex transition-[letter-spacing] duration-300 ease-out group-hover:tracking-[0.12em] group-hover:text-espresso">
        {label}
      </span>
      <span
        aria-hidden
        className="ml-0 inline-block w-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:ml-2 group-hover:w-3 group-hover:opacity-100"
      >
        <svg viewBox="0 0 24 24" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth={1.8}>
          <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
    </a>
  );
}

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      initial={{ y: 20 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ type: "spring", stiffness: 90, damping: 18, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
