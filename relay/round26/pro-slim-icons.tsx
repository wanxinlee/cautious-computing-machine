/**
 * Minimal, refined line icons for the Pro Slim page's characteristics grid —
 * single-weight copper strokes, no fills, no boxed card chrome, consistent
 * with the house style established in about-icons.tsx.
 */

export function NeedleFreeIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <path
        d="M14 34c6-2 10-6 12-12 1.5-4.5 1-8-1-10"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <circle cx="16" cy="32" r="3" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path d="M8 40l6-6" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <path
        d="M36 10a4 4 0 0 1 0 8M32 8a8 8 0 0 1 0 12"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function AssessmentIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <rect x="12" y="8" width="24" height="32" rx="3" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path d="M19 8V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path d="M18 22l4 4 8-9" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 31h12" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
    </svg>
  );
}

export function ComplementaryIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <circle cx="18" cy="24" r="9" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <circle cx="30" cy="24" r="9" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
    </svg>
  );
}

export function GuidanceIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-9 w-9" role="img" aria-hidden>
      <circle cx="24" cy="24" r="14" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path d="M29 18l-4 8-6 4 4-8z" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}
