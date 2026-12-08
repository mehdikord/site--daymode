import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  kicker,
  title,
  accent,
  en,
  href,
  linkLabel = "مشاهده همه",
  className,
}: {
  kicker: string;
  title: string;
  accent?: string;
  en?: string;
  href?: string;
  linkLabel?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn("flex flex-wrap items-end justify-between gap-6", className)}>
      <div className="max-w-2xl">
        <p data-reveal className="mb-4 flex items-center gap-3 text-xs font-medium tracking-[0.3em] text-ember">
          <span className="h-px w-10 bg-ember" />
          {kicker}
        </p>
        <h2 data-reveal className="text-4xl leading-[1.15] font-black text-balance md:text-6xl">
          {title} {accent && <span className="text-ember">{accent}</span>}
        </h2>
        {en && (
          <p data-reveal className="mt-3 font-display text-xl text-muted-foreground italic md:text-2xl">
            {en}
          </p>
        )}
      </div>
      {href && (
        <Link
          data-reveal
          href={href}
          className="group inline-flex items-center gap-3 rounded-full border border-border px-6 py-3 text-sm transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
        >
          {linkLabel}
          <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-1.5" />
        </Link>
      )}
    </Reveal>
  );
}
