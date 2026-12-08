"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import { products, testimonials } from "@/lib/data";
import { faNum, pad2 } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";

const EASE = [0.22, 1, 0.36, 1] as const;
const CYCLE = 7000;

// Pair every testimonial with the product it mentions (all words must match).
const ITEMS = testimonials.map((t) => {
  const words = t.product.split(" ");
  const product = products.find((p) => words.every((w) => p.name.includes(w))) ?? products[0];
  return { ...t, product };
});

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = ITEMS[i];
  const go = (d: number) => setI((v) => (v + d + ITEMS.length) % ITEMS.length);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setI((v) => (v + 1) % ITEMS.length), CYCLE);
    return () => clearTimeout(id);
  }, [i, paused, reduce]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="نظرات مشتریان"
      className="relative mx-auto max-w-[1440px] overflow-hidden px-5 pt-20 pb-24 md:px-8 md:pt-24 md:pb-32"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Quote */}
        <Reveal className="min-w-0 lg:col-span-7">
          <div data-reveal className="flex items-center justify-between gap-4">
            <p className="flex items-center gap-3 text-xs tracking-[0.3em] text-ember">
              <span className="h-px w-10 bg-ember" /> از زبان خودشان
            </p>
            <p className="ltr font-display text-lg text-muted-foreground italic tabular-nums">
              <span className="text-cream">{pad2(i + 1)}</span> / {pad2(ITEMS.length)}
            </p>
          </div>

          <div data-reveal className="relative mt-10 min-h-[14rem] md:min-h-[15rem]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.figure
                key={i}
                aria-live="polite"
                className="relative"
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                <blockquote className="text-2xl leading-[1.75] font-bold text-balance md:text-[2.15rem] md:leading-[1.7]">
                  {t.text.split(" ").map((w, k) => (
                    <motion.span
                      key={k}
                      className="inline-block"
                      initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{ duration: 0.6, delay: k * 0.035, ease: EASE }}
                    >
                      {w}&nbsp;
                    </motion.span>
                  ))}
                </blockquote>
                <motion.figcaption
                  className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.6, delay: 0.35 }}
                >
                  <span className="font-bold">{t.name}</span>
                  <span className="h-3 w-px bg-border" />
                  <span className="text-muted-foreground">{t.city}</span>
                  <span className="h-3 w-px bg-border" />
                  <span className="flex gap-0.5" aria-label={`${t.rating} از ۵ ستاره`}>
                    {Array.from({ length: 5 }).map((_, k) => (
                      <Star key={k} className={cn("size-3.5", k < t.rating ? "fill-ember text-ember" : "text-white/20")} />
                    ))}
                  </span>
                </motion.figcaption>
              </motion.figure>
            </AnimatePresence>
          </div>

          {/* Navigation: product thumbnails as avatars */}
          <div data-reveal className="mt-12 flex items-center gap-5 border-t border-border pt-8">
            <div className="no-scrollbar flex min-w-0 flex-1 items-center gap-2.5 overflow-x-auto px-1 py-1" role="tablist" aria-label="انتخاب نظر">
              {ITEMS.map((it, k) => (
                <button
                  key={k}
                  type="button"
                  role="tab"
                  aria-selected={k === i}
                  aria-label={`نظر ${it.name}`}
                  onClick={() => setI(k)}
                  className={cn(
                    "relative size-11 shrink-0 overflow-hidden rounded-full transition-all duration-500",
                    k === i ? "ring-2 ring-ember ring-offset-2 ring-offset-background" : "opacity-45 grayscale hover:opacity-90 hover:grayscale-0",
                  )}
                >
                  <Image src={it.product.images[0]} alt="" fill sizes="44px" className="object-cover" />
                </button>
              ))}
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="نظر قبلی"
                className="grid size-11 place-items-center rounded-full border border-border transition hover:border-cream active:scale-95"
              >
                <ChevronRight className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="نظر بعدی"
                className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground transition hover:bg-ember active:scale-95"
              >
                <ChevronLeft className="size-5" />
              </button>
            </div>
          </div>
          {/* Auto-advance progress */}
          <div className="mt-4 h-px overflow-hidden bg-white/[0.06]">
            {!reduce && (
              <span
                key={`${i}-${paused}`}
                className={cn("block h-full origin-right bg-ember", paused ? "scale-x-0" : "animate-[bs-progress_7s_linear_forwards]")}
              />
            )}
          </div>
        </Reveal>

        {/* Purchased product */}
        <Reveal className="relative mx-auto w-full min-w-0 max-w-sm lg:col-span-5 lg:max-w-none">
          <div data-reveal className="relative mx-auto aspect-[4/5] w-[78%] overflow-hidden rounded-t-full bg-muted">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.div
                key={t.product.slug + i}
                className="absolute inset-0"
                initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
                animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
                exit={{ opacity: 0.5 }}
                transition={{ duration: 1, ease: EASE }}
              >
                <motion.div className="absolute inset-0" initial={{ scale: 1.2 }} animate={{ scale: 1 }} transition={{ duration: 1.4, ease: EASE }}>
                  <Image src={t.product.images[0]} alt={t.product.name} fill sizes="(min-width:1024px) 30vw, 70vw" className="object-cover" />
                </motion.div>
              </motion.div>
            </AnimatePresence>
            <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <Link
              href={`/product/${t.product.slug}`}
              className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-full bg-black/35 py-2 ps-5 pe-2 text-sm backdrop-blur-md transition hover:bg-black/55"
            >
              <span className="min-w-0">
                <span className="block text-[11px] text-cream/60">خرید {t.name.split(" ")[0]}</span>
                <span className="block truncate font-bold">{t.product.name}</span>
              </span>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-cream text-ink">
                <ChevronLeft className="size-4" />
              </span>
            </Link>
          </div>

          {/* Overall rating */}
          <div data-reveal className="absolute top-[12%] -start-1 rounded-2xl border border-white/10 bg-card/80 px-5 py-4 backdrop-blur-xl md:start-0">
            <p className="flex items-baseline gap-2">
              <span className="text-3xl font-black">{faNum(4.9)}</span>
              <Star className="size-4 fill-ember text-ember" />
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">از {faNum(3840)} نظر ثبت‌شده</p>
          </div>
          <p data-reveal className="ltr absolute -end-1 bottom-[22%] max-md:hidden font-display text-xl text-muted-foreground italic [writing-mode:vertical-rl] md:end-0">
            Words from Day Mode women
          </p>
        </Reveal>
      </div>
    </section>
  );
}
