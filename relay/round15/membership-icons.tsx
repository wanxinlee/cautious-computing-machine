/**
 * Minimal, refined line icons for the Membership page's benefits row —
 * single-weight copper strokes, no fills, no boxed card chrome, consistent
 * with the house style established in about-icons.tsx.
 */

export function CreditsIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" role="img" aria-hidden>
      <rect
        x="6"
        y="14"
        width="36"
        height="24"
        rx="3"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
      />
      <path d="M6 21h36" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path
        d="M13 29h8"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function BirthdayIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" role="img" aria-hidden>
      <path
        d="M24 10v6"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M20 10c0 1.5 1.2 2 2 2.6.8-.6 2-1.1 2-2.6 0-1.1-.9-2-2-2s-2 .9-2 2z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
      />
      <path
        d="M10 22c1.4-2 3-2 4 0s2.6 2 4 0 3-2 4 0 2.6 2 4 0 3-2 4 0 2.6 2 4 0"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
      <path
        d="M10 22v12a2 2 0 0 0 2 2h20a2 2 0 0 0 2-2V22"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
      />
    </svg>
  );
}

export function ValidityIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" role="img" aria-hidden>
      <rect
        x="8"
        y="12"
        width="32"
        height="28"
        rx="3"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
      />
      <path d="M8 19h32" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path d="M16 9v6M32 9v6" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} strokeLinecap="round" />
      <path
        d="M24 24v6l4 3"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" role="img" aria-hidden>
      <circle cx="14" cy="24" r="4" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <circle cx="34" cy="13" r="4" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <circle cx="34" cy="35" r="4" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path
        d="M17.5 22l13-7M17.5 26l13 7"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function TwoOutletsIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-10 w-10" role="img" aria-hidden>
      <path
        d="M14 10c-4.4 0-8 3.5-8 7.9 0 5.9 8 14.1 8 14.1s8-8.2 8-14.1c0-4.4-3.6-7.9-8-7.9z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
      />
      <circle cx="14" cy="17.5" r="2.6" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
      <path
        d="M34 16c-3.6 0-6.5 2.9-6.5 6.4 0 4.8 6.5 11.6 6.5 11.6s6.5-6.8 6.5-11.6c0-3.5-2.9-6.4-6.5-6.4z"
        fill="none"
        stroke="var(--color-copper)"
        strokeWidth={1.5}
      />
      <circle cx="34" cy="22.2" r="2.2" fill="none" stroke="var(--color-copper)" strokeWidth={1.5} />
    </svg>
  );
}
