export function BagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      aria-hidden
    >
      <path
        d="M6.5 8.5h11l0.9 11.2a1.5 1.5 0 0 1-1.5 1.63H7.1a1.5 1.5 0 0 1-1.5-1.63L6.5 8.5Z"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M9 8.5V7a3 3 0 0 1 6 0v1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
