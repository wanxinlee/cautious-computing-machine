/**
 * Minimal, refined line icons for the Intensive Slim page — single-weight
 * copper strokes, no fills, no boxed card chrome, consistent with the house
 * style established in about-icons.tsx.
 */

export function TargetedIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <circle cx="24" cy="24" r="14" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <circle cx="24" cy="24" r="8" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <circle cx="24" cy="24" r="2" fill="var(--color-copper)" />
    </svg>
  );
}

export function ThermalIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path
        d="M22 10v18a6 6 0 1 0 4 0V10a2 2 0 0 0-4 0z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d="M22 16h4M22 22h4" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

export function PerspirationIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path
        d="M24 9c5 7 9 12.5 9 17.5a9 9 0 1 1-18 0C15 21.5 19 16 24 9z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FirmnessIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path
        d="M24 8l12 4v9c0 9-5 15-12 19C17 36 12 30 12 21v-9z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
      <path d="M18 23l4 4 8-9" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MultiAreaIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <rect x="8" y="8" width="14" height="14" rx="2" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <rect x="26" y="8" width="14" height="14" rx="2" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <rect x="8" y="26" width="14" height="14" rx="2" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <rect x="26" y="26" width="14" height="14" rx="2" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
    </svg>
  );
}

export function ProgressIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path d="M8 36V22M18 36V16M28 36V24M38 36V10" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <path d="M8 40h32" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

export function TummyAreaIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" role="img" aria-hidden>
      <path
        d="M16 10c-3 5-5 10-5 15 0 9 6 14 13 14s13-5 13-14c0-5-2-10-5-15"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <circle cx="24" cy="24" r="2" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
    </svg>
  );
}

export function BackAreaIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" role="img" aria-hidden>
      <path
        d="M24 9c-4 3-6 6-6 10 0 3 2 4 2 7 0 4-3 5-3 9 0 3 3 5 7 5s7-2 7-5c0-4-3-5-3-9 0-3 2-4 2-7 0-4-2-7-6-10z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ThighsAreaIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-8 w-8" role="img" aria-hidden>
      <path
        d="M18 9c-2 6-3 11-3 16 0 6 1 9 1 13M30 9c2 6 3 11 3 16 0 6-1 9-1 13"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path d="M15 9h18" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}
