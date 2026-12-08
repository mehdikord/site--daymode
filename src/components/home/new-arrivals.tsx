"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft } from "lucide-react";
import { newArrivals } from "@/lib/data";
import { faNum } from "@/lib/format";
import { ProductCard } from "../product-card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function NewArrivals() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const items = newArrivals.slice(0, 8);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth + 64;
        const tween = gsap.to(el, {
          x: () => distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (s) => gsap.set(".na-progress", { scaleX: s.progress }),
          },
        });
        gsap.utils.toArray<HTMLElement>(".na-card").forEach((card) => {
          gsap.from(card, {
            yPercent: 18,
            rotate: -3,
            opacity: 0.2,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              containerAnimation: tween,
              // RTL: cards enter from the left edge as the track moves right
              start: "right left",
              end: "center 35%",
              scrub: true,
            },
          });
        });
      });
    },
    { scope: section },
  );

  return (
    <section ref={section} className="relative overflow-hidden bg-ink lg:h-screen">
      <div className="pointer-events-none absolute -bottom-40 -left-40 size-[40rem] rounded-full bg-primary/15 blur-[150px]" />
      <div className="flex h-full flex-col justify-center py-24 lg:py-0">
        <div ref={track} className="flex items-center gap-6 px-5 max-lg:no-scrollbar max-lg:snap-x max-lg:snap-mandatory max-lg:overflow-x-auto md:px-8 lg:gap-8 lg:will-change-transform">
          {/* Intro panel */}
          <div className="w-[82vw] shrink-0 snap-start sm:w-[420px] lg:w-[34vw] lg:pe-10">
            <p className="mb-5 flex items-center gap-3 text-xs tracking-[0.3em] text-ember">
              <span className="h-px w-10 bg-ember" /> تازه‌ها
            </p>
            <h2 className="text-5xl leading-[1.1] font-black md:text-7xl">
              تازه از
              <br />
              <span className="text-ember">گالری</span> رسید.
            </h2>
            <p className="ltr mt-4 text-end font-display text-2xl text-muted-foreground italic">New In — Season 26</p>
            <p className="mt-6 max-w-sm text-sm leading-7 text-muted-foreground">
              هر هفته طرح‌های تازه با تیراژ محدود. قبل از اینکه سایزت تمام شود، انتخابش کن.
            </p>
            <div className="mt-8 flex items-center gap-6">
              <Link
                href="/shop?sort=new"
                className="group inline-flex items-center gap-3 rounded-full bg-cream px-6 py-3.5 text-sm font-bold text-ink transition hover:bg-primary hover:text-primary-foreground"
              >
                همه‌ی تازه‌ها
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              </Link>
              <span className="font-display text-6xl leading-none text-outline-ember italic">{faNum(items.length * 4)}+</span>
            </div>
            <div className="mt-10 hidden h-px w-full origin-right overflow-hidden bg-white/10 lg:block">
              <div className="na-progress h-full origin-right scale-x-0 bg-ember" />
            </div>
          </div>

          {items.map((p, i) => (
            <div key={p.slug} className="na-card w-[66vw] shrink-0 snap-start sm:w-[300px] lg:w-[22vw] lg:max-w-[340px]" style={{ marginTop: i % 2 ? "4rem" : 0 }}>
              <ProductCard product={p} sizes="(min-width:1024px) 22vw, 66vw" />
            </div>
          ))}

          {/* Outro tile */}
          <Link
            href="/shop?sort=new"
            className="group relative aspect-[3/4] w-[66vw] shrink-0 snap-start overflow-hidden rounded-3xl sm:w-[300px] lg:w-[22vw] lg:max-w-[340px]"
          >
            <Image src="/img/rack-neutral.webp" alt="" fill sizes="22vw" className="object-cover transition duration-[1.4s] group-hover:scale-110" />
            <span className="absolute inset-0 bg-primary/80 mix-blend-multiply" />
            <span className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
              <span className="grid size-20 place-items-center rounded-full border border-cream/60 transition-transform duration-700 group-hover:scale-110 group-hover:-rotate-45">
                <ArrowLeft className="size-7" />
              </span>
              <span className="text-2xl font-black">مشاهده همه</span>
              <span className="ltr font-display text-lg italic opacity-80">Discover more</span>
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
