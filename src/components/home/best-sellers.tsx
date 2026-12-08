"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, Flame, Plus, Star } from "lucide-react";
import { toast } from "sonner";
import { bestSellers, discountPercent, getCategory, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { faNum, toman } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Reveal } from "../reveal";
import { SectionHeading } from "../section-heading";
import { Price } from "../product-card";

const ITEMS = bestSellers.slice(0, 6);
const MAX_SOLD = ITEMS[0].sold;
const CYCLE = 5000;
const EASE = [0.22, 1, 0.36, 1] as const;

export function BestSellers() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const p = ITEMS[active];

  // Auto-advance through the ranking until the visitor takes over.
  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => setActive((a) => (a + 1) % ITEMS.length), CYCLE);
    return () => clearTimeout(id);
  }, [active, paused, reduce]);

  return (
    <section className="relative mx-auto max-w-[1440px] px-5 py-24 md:px-8 md:py-32">
      <SectionHeading kicker="پرفروش‌ترین‌ها" title="انتخاب" accent="هزاران زن" en="The most loved pieces" href="/shop?sort=best" />

      {/* Desktop: ranked list + live preview */}
      <Reveal className="mt-12 hidden gap-6 lg:grid lg:grid-cols-12" stagger={0.1}>
        <div data-reveal className="col-span-5 xl:col-span-4">
          <Preview p={p} rank={active + 1} />
        </div>

        <ol
          data-reveal
          className="col-span-7 flex flex-col justify-between xl:col-span-8"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {ITEMS.map((item, i) => (
            <Row
              key={item.slug}
              p={item}
              rank={i + 1}
              active={i === active}
              running={i === active && !paused && !reduce}
              onSelect={() => setActive(i)}
            />
          ))}
        </ol>
      </Reveal>

      {/* Mobile / tablet: compact ranked cards */}
      <Reveal className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 lg:hidden" stagger={0.06}>
        {ITEMS.map((item, i) => (
          <MiniCard key={item.slug} p={item} rank={i + 1} />
        ))}
      </Reveal>
    </section>
  );
}

function Preview({ p, rank }: { p: Product; rank: number }) {
  const { add, setOpen } = useCart();
  const off = discountPercent(p);

  const quickAdd = () => {
    add(p.slug, p.colors[0].name, p.sizes[Math.min(1, p.sizes.length - 1)]);
    toast.success("به سبد خرید اضافه شد", {
      description: p.name,
      action: { label: "مشاهده سبد", onClick: () => setOpen(true) },
    });
  };

  return (
    <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-muted">
      <AnimatePresence initial={false} mode="popLayout">
        <motion.div
          key={p.slug}
          className="absolute inset-0"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ opacity: 0.6 }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <motion.div
            className="absolute inset-0"
            initial={{ scale: 1.25 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <Image src={p.images[0]} alt={p.name} fill sizes="(min-width:1280px) 30vw, 40vw" className="object-cover" />
          </motion.div>
        </motion.div>
      </AnimatePresence>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/5 to-black/30" />

      <div className="absolute inset-x-5 top-5 flex items-center justify-between">
        <span className="flex items-center gap-1.5 rounded-full bg-black/35 px-3 py-1.5 text-xs font-bold backdrop-blur-md">
          <Flame className="size-3.5 text-ember" /> رتبه {faNum(rank)} فروش ماه
        </span>
        {off > 0 && (
          <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">{faNum(off)}٪ تخفیف</span>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={p.slug}
          className="absolute inset-x-5 bottom-5"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease: EASE }}
        >
          <p className="text-xs text-cream/70">{getCategory(p.category)?.name}</p>
          <Link href={`/product/${p.slug}`} className="mt-1 block text-2xl font-black transition-colors hover:text-ember">
            {p.name}
          </Link>
          <div className="mt-4 flex items-center justify-between gap-3">
            <div>
              {p.oldPrice && <del className="block text-xs text-cream/50 tabular-nums">{toman(p.oldPrice)}</del>}
              <Price value={p.price} className="text-lg font-black" />
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={quickAdd}
                aria-label={`افزودن ${p.name} به سبد`}
                className="grid size-11 place-items-center rounded-full bg-white/15 backdrop-blur-md transition hover:bg-white/25 active:scale-95"
              >
                <Plus className="size-5" />
              </button>
              <Link
                href={`/product/${p.slug}`}
                className="flex h-11 items-center gap-2 rounded-full bg-cream px-5 text-sm font-bold text-ink transition hover:bg-primary hover:text-primary-foreground"
              >
                خرید <ArrowLeft className="size-4" />
              </Link>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function Row({
  p,
  rank,
  active,
  running,
  onSelect,
}: {
  p: Product;
  rank: number;
  active: boolean;
  running: boolean;
  onSelect: () => void;
}) {
  const share = p.sold / MAX_SOLD;

  return (
    <li className="relative">
      <Link
        href={`/product/${p.slug}`}
        onPointerEnter={onSelect}
        onFocus={onSelect}
        aria-current={active ? "true" : undefined}
        className={cn(
          "group relative flex items-center gap-5 overflow-hidden rounded-2xl px-4 py-2.5 xl:gap-7 transition-colors duration-500",
          active ? "bg-card" : "hover:bg-card/50",
        )}
      >
        <span
          className={cn(
            "ltr w-12 shrink-0 text-center font-display text-[2.75rem] leading-none italic transition-colors duration-500",
            active ? "text-ember" : "text-cream/20 group-hover:text-cream/50",
          )}
        >
          {String(rank).padStart(2, "0")}
        </span>

        <span className="relative aspect-[3/4] w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
          <Image src={p.images[0]} alt="" fill sizes="64px" className="object-cover transition-transform duration-700 group-hover:scale-110" />
        </span>

        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[11px] text-muted-foreground">
            {getCategory(p.category)?.name}
            <span className="size-1 rounded-full bg-white/20" />
            <Star className="size-3 fill-ember text-ember" /> {faNum(p.rating)}
          </span>
          <span className="mt-1 block truncate text-[17px] font-bold">{p.name}</span>
          <span className="mt-2 flex items-center gap-1.5">
            {p.colors.slice(0, 4).map((c) => (
              <span key={c.hex} title={c.name} className="size-2.5 rounded-full ring-1 ring-white/20" style={{ background: c.hex }} />
            ))}
          </span>
        </span>

        {/* Relative popularity */}
        <span className="hidden w-36 shrink-0 xl:block">
          <span className="flex items-baseline justify-between text-[11px] text-muted-foreground">
            محبوبیت
            <span className="tabular-nums">{faNum(p.sold)} فروش</span>
          </span>
          <span className="relative mt-2 block h-1 overflow-hidden rounded-full bg-white/[0.07]">
            <span
              className={cn(
                "absolute inset-y-0 start-0 rounded-full transition-colors duration-500",
                active ? "bg-ember" : "bg-cream/25",
              )}
              style={{ width: `${share * 100}%` }}
            />
          </span>
        </span>

        <span className="w-32 shrink-0 text-end">
          {p.oldPrice && <del className="block text-xs text-muted-foreground/70 tabular-nums">{toman(p.oldPrice)}</del>}
          <Price value={p.price} className="text-[15px] font-bold" />
        </span>

        <span
          className={cn(
            "grid size-10 shrink-0 place-items-center rounded-full border transition-all duration-500",
            active ? "border-primary bg-primary text-primary-foreground" : "border-border text-muted-foreground",
          )}
        >
          <ArrowLeft className="size-4 transition-transform duration-500 group-hover:-translate-x-0.5" />
        </span>

        {/* Auto-advance timer */}
        {active && (
          <span
            key={running ? "run" : "idle"}
            className={cn(
              "absolute inset-x-4 bottom-0 h-px origin-right bg-ember",
              running ? "animate-[bs-progress_5s_linear_forwards]" : "scale-x-0",
            )}
          />
        )}
      </Link>
    </li>
  );
}

function MiniCard({ p, rank }: { p: Product; rank: number }) {
  return (
    <Link
      data-reveal
      href={`/product/${p.slug}`}
      className="group relative w-[58vw] max-w-[260px] shrink-0 snap-start overflow-hidden rounded-3xl bg-muted"
    >
      <span className="relative block aspect-[3/4]">
        <Image src={p.images[0]} alt={p.name} fill sizes="60vw" className="object-cover" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
        <span className="ltr absolute top-3 left-4 font-display text-5xl leading-none text-cream italic drop-shadow-[0_4px_16px_rgba(0,0,0,.5)]">
          {String(rank).padStart(2, "0")}
        </span>
        <span className="absolute inset-x-4 bottom-4">
          <span className="block truncate text-sm font-bold">{p.name}</span>
          <span className="mt-1 flex items-center justify-between gap-2 text-[11px] text-cream/70">
            <span>{faNum(p.sold)} فروش</span>
            <Price value={p.price} className="text-xs font-bold text-cream" />
          </span>
        </span>
      </span>
    </Link>
  );
}
