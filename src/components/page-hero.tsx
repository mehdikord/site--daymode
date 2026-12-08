import Image from "next/image";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function Crumbs({ items, className }: { items: { href?: string; label: string }[]; className?: string }) {
  return (
    <nav aria-label="مسیر صفحه" className={cn("text-xs text-muted-foreground", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => (
          <li key={c.label} className="flex items-center gap-1.5">
            {c.href ? (
              <Link href={c.href} className="transition hover:text-foreground">
                {c.label}
              </Link>
            ) : (
              <span className="text-foreground" aria-current="page">
                {c.label}
              </span>
            )}
            {i < items.length - 1 && <ChevronLeft className="size-3 opacity-50" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  title,
  en,
  text,
  image,
  crumbs,
  children,
}: {
  title: string;
  en: string;
  text?: string;
  image?: string;
  crumbs: { href?: string; label: string }[];
  children?: React.ReactNode;
}) {
  return (
    <section className="grain relative isolate overflow-hidden border-b border-border bg-ink pt-40 pb-16 md:pt-48 md:pb-20">
      {image && (
        <>
          <Image src={image} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-35" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-background via-background/70 to-background/30" />
        </>
      )}
      <div className="pointer-events-none absolute -top-40 left-1/4 -z-10 size-[36rem] rounded-full bg-primary/20 blur-[140px]" />
      <span className="ltr pointer-events-none absolute -bottom-6 left-4 -z-10 font-display text-[18vw] leading-none text-white/[0.03] italic select-none md:-bottom-10">
        {en}
      </span>
      <Reveal className="mx-auto max-w-[1440px] px-5 md:px-8">
        <div data-reveal>
          <Crumbs items={crumbs} />
        </div>
        <h1 data-reveal className="mt-6 text-5xl leading-[1.1] font-black md:text-7xl">
          {title}
        </h1>
        <p data-reveal className="ltr mt-3 text-end font-display text-2xl text-ember italic md:w-fit md:text-3xl">
          {en}
        </p>
        {text && (
          <p data-reveal className="mt-6 max-w-xl text-sm leading-7 text-muted-foreground md:text-base">
            {text}
          </p>
        )}
        {children}
      </Reveal>
    </section>
  );
}
