/**
 * Minimal, refined line icons for the Diode 808 page's benefits grid —
 * single-weight copper strokes, no fills, no boxed card chrome, consistent
 * with the house style established in about-icons.tsx.
 */

export function UnlimitedIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path
        d="M16 24c0-4 3.2-7 7-7 3.4 0 5.2 2.3 7 4.6 1.8 2.3 3.6 4.6 7 4.6 3.9 0 7-3.1 7-7.1s-3.1-7.1-7-7.1c-3.4 0-5.2 2.3-7 4.6-1.8 2.3-3.6 4.6-7 4.6-3.9 0-7-3.1-7-7.1"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
        transform="translate(0 2)"
      />
    </svg>
  );
}

export function CoolingIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path d="M24 8v32M12 15l24 18M36 15L12 33" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M24 8l-4 3M24 8l4 3M24 40l-4-3M24 40l4-3" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M12 15l-1 5M12 15l5 1M36 15l1 5M36 15l-5 1" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M36 33l1-5M36 33l-5-1M12 33l-1-5M12 33l5-1" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

export function LongTermIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path d="M8 36V22M18 36V16M28 36V24M38 36V10" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M8 40h32" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

export function PersonalisedIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path d="M8 16h14M30 16h10M8 32h10M26 32h14" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <circle cx="26" cy="16" r="4" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <circle cx="22" cy="32" r="4" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
    </svg>
  );
}

export function FinerRegrowthIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path d="M10 14v20M18 17v14M26 20v8M34 22v4" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

export function StressFreeIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path
        d="M24 36s-12-7.2-12-15.6C12 15 15.8 12 19.6 12c2 0 3.8 1 4.4 2.6C24.6 13 26.4 12 28.4 12 32.2 12 36 15 36 20.4 36 28.8 24 36 24 36z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  );
}
