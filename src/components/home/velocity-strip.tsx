"use client";

import ScrollVelocity from "../ScrollVelocity";

export function VelocityStrip({ texts, className }: { texts: string[]; className?: string }) {
  return (
    <div className={`ltr border-y border-border py-6 md:py-8 ${className ?? ""}`}>
      <ScrollVelocity
        texts={texts}
        velocity={60}
        numCopies={6}
        className="font-display italic"
        fontSize="clamp(2.75rem, 7vw, 6.5rem)"
        fontWeight={400}
        outlineAlternate
        gap={48}
        separator={<span className="mx-6 text-primary not-italic">✦</span>}
      />
    </div>
  );
}
