"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, MapPin, Navigation } from "lucide-react";
import { store } from "@/lib/data";
import Magnet from "../Magnet";
import ShinyText from "../ShinyText";
import { socials } from "../layout/social-links";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const collage = [
  { src: "/img/p/mango-hoodie-1.webp", cls: "top-[8%] right-[4%] w-[16%] rotate-[6deg]" },
  { src: "/img/p/autumn-jogger-1.webp", cls: "bottom-[6%] right-[14%] w-[13%] -rotate-[8deg]" },
  { src: "/img/p/leather-knit-hood-jacket-1.webp", cls: "top-[10%] left-[5%] w-[15%] -rotate-[7deg]" },
  { src: "/img/p/basic-crop-tee-1.webp", cls: "bottom-[8%] left-[15%] w-[12%] rotate-[9deg]" },
];

export function CTA() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".cta-box", {
          clipPath: "inset(20% 20% 20% 20% round 120px)",
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
        });
        gsap.utils.toArray<HTMLElement>(".cta-img").forEach((el, i) => {
          gsap.from(el, {
            y: 160,
            opacity: 0,
            rotate: 0,
            duration: 1.4,
            delay: 0.4 + i * 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
          });
          gsap.to(el, {
            yPercent: i % 2 ? -40 : -20,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true },
          });
        });
        gsap.from(".cta-copy > *", {
          y: 50,
          opacity: 0,
          stagger: 0.1,
          duration: 1.1,
          delay: 0.5,
          ease: "expo.out",
          scrollTrigger: { trigger: ref.current, start: "top 75%", once: true },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="mx-auto max-w-[1440px] px-3 py-16 md:px-8">
      <div className="cta-box grain relative isolate overflow-hidden rounded-[40px] border border-border bg-card px-6 py-24 md:py-32">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_100%,rgba(210,81,27,.5),transparent_70%)]" />
        <div className="pointer-events-none absolute -bottom-1/2 left-1/2 -z-10 size-[44rem] -translate-x-1/2 animate-spin-slow rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(240,122,58,.35),transparent_40%)] blur-3xl" />

        {collage.map((c) => (
          <div key={c.src} className={`cta-img absolute hidden aspect-[3/4] overflow-hidden rounded-2xl ring-1 ring-white/10 md:block ${c.cls}`}>
            <Image src={c.src} alt="" fill sizes="16vw" className="object-cover" />
          </div>
        ))}

        <div className="cta-copy relative mx-auto flex max-w-2xl flex-col items-center text-center">
          <p className="ltr font-display text-2xl italic md:text-3xl">
            <ShinyText text="Your story, in Day Mode." color="#a8958a" shineColor="#ffd2b0" speed={3} />
          </p>
          <h2 className="mt-5 text-4xl leading-[1.2] font-black text-balance md:text-7xl">
            امروز روز <span className="text-ember">درخشیدن</span> توست.
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted-foreground md:text-base">
            هودی، دورس، بافت، جاگر و لگ؛ آماده‌ی ارسال به سراسر ایران. کالکشن را ببین، یا سری به گالری ما در گرگان بزن.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Magnet padding={80} magnetStrength={3}>
              <Link
                href="/shop"
                className="group relative flex h-16 items-center gap-4 overflow-hidden rounded-full bg-primary ps-8 pe-2 text-base font-bold text-primary-foreground shadow-[0_20px_60px_-15px_rgba(210,81,27,.9)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-cream transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-x-0" />
                <span className="relative transition-colors duration-700 group-hover:text-ink">مشاهده محصولات</span>
                <span className="relative grid size-12 place-items-center rounded-full bg-black/20 transition-all duration-700 group-hover:-rotate-45 group-hover:bg-primary">
                  <ArrowLeft className="size-5" />
                </span>
              </Link>
            </Magnet>
            <a
              href={store.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-16 items-center gap-3 rounded-full border border-white/20 px-7 text-base font-bold backdrop-blur-md transition hover:border-cream"
            >
              <Navigation className="size-5 text-ember transition-transform duration-500 group-hover:rotate-45" />
              مسیریابی تا فروشگاه
            </a>
          </div>

          <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="size-3.5 text-ember" /> گرگان، پاساژ هیرکان، طبقه همکف، واحد ۱۰۷
          </p>

          <div className="mt-12 flex flex-col items-center gap-4">
            <span className="text-xs tracking-[0.3em] text-muted-foreground">ما را دنبال کنید</span>
            <ul className="flex gap-3">
              {socials.map(({ key, label, href, Icon }) => (
                <li key={key}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="group flex h-12 items-center gap-2 rounded-full border border-white/15 bg-black/20 px-4 text-sm backdrop-blur transition-all duration-500 hover:-translate-y-1 hover:border-primary hover:bg-primary"
                  >
                    <Icon className="size-[18px]" />
                    <span className="hidden sm:inline">{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
