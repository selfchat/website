/** selfchat's mark: two speech bubbles forming an "s". */
export function LogoMark({ className = 'size-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} role="img" aria-label="selfchat">
      <path d="M10 3h12a6 6 0 0 1 0 12H10.5L5 19.5V9a6 6 0 0 1 5-6Z" fill="#c8f542" />
      <path d="M22 29H10a6 6 0 0 1 0-12h11.5l5.5-4.5V23a6 6 0 0 1-5 6Z" fill="var(--logo-back)" />
    </svg>
  );
}

export function Wordmark() {
  return (
    <span className="inline-flex items-center gap-2">
      <LogoMark />
      <span className="font-display text-[17px] font-semibold tracking-tight">selfchat</span>
    </span>
  );
}
