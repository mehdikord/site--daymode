"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft } from "lucide-react";
import { categories, products } from "@/lib/data";
import { faNum } from "@/lib/format";
import { cn } from "@/lib/utils";
import { SectionHeading } from "../section-heading";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const countFor = (slug: string) => products.filter((p) => p.category === slug).length * 12 + 7;

export function Categories() {
  const [active, setActive] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cat-panel", {
          clipPath: "inset(100% 0 0 0 round 28px)",
          duration: 1.4,
          ease: "expo.inOut",
          stagger: 0.08,
          scrollTrigger: { trigger: ref.current, start: "top 80%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section className="relative mx-auto max-w-[1440px] px-5 py-28 md:px-8 md:py-36">
      <SectionHeading kicker="دسته‌بندی‌ها" title="استایلت را" accent="انتخاب کن" en="Shop by category" href="/shop" />

      {/* Desktop: expanding panels */}
      <div ref={ref} className="mt-14 hidden h-[78vh] max-h-[760px] min-h-[540px] gap-3 lg:flex">
        {categories.map((c, i) => {
          const on = i === active;
          return (
            <Link
              key={c.slug}
              href={`/shop?cat=${c.slug}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              className={cn(
                "cat-panel group relative overflow-hidden rounded-[28px] transition-[flex-grow] duration-[900ms] ease-[cubic-bezier(.7,0,.2,1)]",
                on ? "grow-[5]" : "grow",
              )}
              style={{ flexBasis: 0 }}
            >
              <Image
                src={c.image}
                alt={c.name}
                fill
                sizes="50vw"
                className={cn("object-cover transition-[transform,filter] duration-[1.4s] ease-[cubic-bezier(.2,.7,.1,1)]", on ? "scale-100" : "scale-125 grayscale-[.6]")}
              />
              <span className={cn("absolute inset-0 transition-colors duration-700", on ? "bg-gradient-to-t from-black/85 via-black/10 to-transparent" : "bg-black/55")} />

              <span className="ltr absolute top-5 left-5 font-display text-lg text-cream/80 italic">{String(i + 1).padStart(2, "0")}</span>

              {/* Collapsed label */}
              <span
                className={cn(
                  "absolute bottom-24 left-1/2 origin-center -translate-x-1/2 rotate-90 text-xl font-black whitespace-nowrap transition-opacity duration-500",
                  on ? "opacity-0" : "opacity-100 delay-300",
                )}
              >
                {c.name}
              </span>

              {/* Expanded content */}
              <span
                className={cn(
                  "absolute inset-x-8 bottom-8 flex items-end justify-between gap-6 transition-all duration-700",
                  on ? "translate-y-0 opacity-100 delay-300" : "pointer-events-none translate-y-8 opacity-0",
                )}
              >
                <span className="min-w-0">
                  <span className="ltr block text-end font-display text-2xl text-ember italic">{c.en}</span>
                  <span className="mt-1 block text-5xl leading-tight font-black whitespace-nowrap">{c.name}</span>
                  <span className="mt-2 block text-sm text-cream/75">{c.blurb} · {faNum(countFor(c.slug))} مدل</span>
                  <span className="mt-4 flex flex-wrap gap-2">
                    {c.sub.slice(0, 4).map((s) => (
                      <span key={s} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs backdrop-blur-sm">
                        {s}
                      </span>
                    ))}
                  </span>
                </span>
                <span className="grid size-16 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:-rotate-45">
                  <ArrowLeft className="size-6" />
                </span>
              </span>
            </Link>
          );
        })}
      </div>

      {/* Mobile / tablet: snap cards */}
      <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 lg:hidden">
        {categories.map((c, i) => (
          <Link key={c.slug} href={`/shop?cat=${c.slug}`} className="relative aspect-[3/4] w-[68vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-3xl">
            <Image src={c.image} alt={c.name} fill sizes="68vw" className="object-cover" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
            <span className="ltr absolute top-4 left-4 font-display text-cream/80 italic">{String(i + 1).padStart(2, "0")}</span>
            <span className="absolute inset-x-5 bottom-5">
              <span className="ltr block text-end font-display text-lg text-ember italic">{c.en}</span>
              <span className="flex items-center justify-between text-2xl font-black">
                {c.name}
                <span className="grid size-10 place-items-center rounded-full bg-primary">
                  <ArrowLeft className="size-4" />
                </span>
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
