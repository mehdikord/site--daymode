import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

export const InstagramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4.2" />
    <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const TelegramIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden {...p}>
    <path d="M21.4 4.2 2.9 11.3c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.4.8.9.8.4 0 .6-.2.9-.5l2.3-2.2 4.7 3.5c.9.5 1.5.2 1.7-.8l3.1-14.6c.3-1.3-.5-1.9-1.4-1.5Zm-3.2 3.4-8.7 7.9-.3 3.6-1.5-4.6 10.1-6.4c.5-.3.9-.1.4.4v-.9Z" />
  </svg>
);

/** Bale messenger – simplified mark */
export const BaleIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d="M5 3v9.5a7 7 0 1 0 7-7H8.5" />
    <circle cx="12" cy="12.5" r="2.2" fill="currentColor" stroke="none" />
  </svg>
);

export const WhatsappIcon = (p: P) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...p}>
    <path d="M3.5 20.5 5 16a8.5 8.5 0 1 1 3.2 3.1L3.5 20.5Z" />
    <path d="M9 9.2c.2 2.6 2.7 5.1 5.4 5.6l1.2-1.3-1.8-.9-.8.7c-1-.4-2-1.4-2.4-2.4l.7-.8-.8-1.8L9 9.2Z" fill="currentColor" strokeWidth={0.8} />
  </svg>
);

export const Logo = ({ className = "" }: { className?: string }) => (
  <span className={`inline-flex flex-col items-center leading-none ${className}`}>
    <span className="font-display text-[1.65em] italic tracking-[-0.02em]">
      Day<span className="text-primary">·</span>Mode
    </span>
    <span className="mt-1 text-[0.5em] text-muted-foreground">دی مد</span>
  </span>
);
