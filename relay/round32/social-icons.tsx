/**
 * Monochrome social platform marks for the site header — single-weight
 * currentColor icons, no brand colors or container chrome, consistent with
 * the house line-icon style used elsewhere (e.g. intensive-slim-icons.tsx).
 */

export function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden
    >
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M16.2 3h-3v12.3a2.8 2.8 0 1 1-2-2.68V9.5a5.9 5.9 0 1 0 5 5.84V9.9a7.6 7.6 0 0 0 4.3 1.33V8.1A4.6 4.6 0 0 1 16.2 3z" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M14.5 21v-7.6h2.6l.4-3h-3V8.3c0-.87.24-1.46 1.5-1.46h1.6V4.14C16.9 4.05 15.9 4 14.7 4c-2.44 0-4.1 1.49-4.1 4.22v2.18H8v3h2.6V21z" />
    </svg>
  );
}

export function RedNoteIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden
    >
      <path d="M5 4.5h10.5L19 8v11.5H5z" strokeLinejoin="round" />
      <path d="M15.5 4.5V8H19" strokeLinejoin="round" />
      <path d="M8 12h6M8 15.2h4" strokeLinecap="round" />
    </svg>
  );
}

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/thebeautyritual.sg/", Icon: InstagramIcon },
  { label: "TikTok", href: "https://www.tiktok.com/@thebeautyritual.sg", Icon: TikTokIcon },
  { label: "Facebook", href: "https://www.facebook.com/thebeautyritual.sg/", Icon: FacebookIcon },
  {
    label: "RedNote (Xiaohongshu)",
    href: "https://www.rednote.com/user/profile/6289005c0000000021022d44",
    Icon: RedNoteIcon,
  },
];
