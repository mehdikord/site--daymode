"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ChevronLeft, ChevronRight, MoveHorizontal, Plus, Zap } from "lucide-react";
import { toast } from "sonner";
import { deals, discountPercent, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { faNum, toman } from "@/lib/format";
import { useDragScroll } from "@/lib/use-drag-scroll";
import { cn } from "@/lib/utils";
import { Countdown } from "../countdown";
import { Price } from "../product-card";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function DealCard({ p }: { p: Product }) {
  const { add, setOpen } = useCart();
  const d = p.deal!;
  const pct = Math.round((d.sold / d.stock) * 100);
  return (
    <article className="deal-card group relative flex w-[78vw] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-white/10 bg-black/35 backdrop-blur-xl sm:w-[300px]">
      <Link href={`/product/${p.slug}`} className="relative block aspect-[4/5] overflow-hidden">
        <Image src={p.images[0]} alt={p.name} fill sizes="300px" className="object-cover transition duration-[1.2s] group-hover:scale-110" />
        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <span className="absolute start-4 top-4 grid size-16 place-items-center rounded-full bg-primary text-center leading-none font-black text-primary-foreground shadow-[0_0_0_6px_rgba(210,81,27,.25)]">
          <span className="text-lg">
            {faNum(discountPercent(p))}٪
            <span className="block text-[10px] font-medium">تخفیف</span>
          </span>
        </span>
        <span className="absolute inset-x-4 bottom-4 flex items-center justify-between text-xs">
          <span className="text-cream/80">پایان تا</span>
          <Countdown hours={d.hours} variant="small" />
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-bold">{p.name}</h3>
        <div className="mt-2 flex items-baseline gap-3">
          <Price value={p.price} className="text-lg font-black text-ember" />
          <del className="text-xs text-muted-foreground tabular-nums">{toman(p.oldPrice!)}</del>
        </div>
        <div className="mt-4">
          <div className="mb-1.5 flex justify-between text-[11px] text-muted-foreground">
            <span>{faNum(pct)}٪ فروخته شد</span>
            <span>فقط {faNum(d.stock - d.sold)} عدد باقی‌مانده</span>
          </div>
          <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
            <div className="deal-bar h-full origin-right rounded-full bg-gradient-to-l from-ember to-primary" style={{ width: `${pct}%` }} />
          </div>
        </div>
        <button
          onClick={() => {
            add(p.slug, p.colors[0].name, p.sizes[Math.min(1, p.sizes.length - 1)]);
            toast.success("به سبد خرید اضافه شد", { description: p.name, action: { label: "مشاهده سبد", onClick: () => setOpen(true) } });
          }}
          className="mt-5 flex items-center justify-center gap-2 rounded-full border border-white/15 py-3 text-sm font-bold transition hover:border-primary hover:bg-primary"
        >
          <Plus className="size-4" /> افزودن به سبد
        </button>
      </div>
    </article>
  );
}

export function FlashDeals() {
  const sectionRef = useRef<HTMLElement>(null);
  const { ref, edges, dragging, page } = useDragScroll<HTMLDivElement>();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top 75%", once: true } });
        tl.from(".deal-box", { scale: 0.92, opacity: 0, duration: 1.2, ease: "expo.out" })
          .from(".deal-copy > *", { y: 40, opacity: 0, stagger: 0.08, duration: 0.9, ease: "expo.out" }, "-=0.8")
          .from(".deal-card", { x: -80, opacity: 0, stagger: 0.1, duration: 1, ease: "expo.out" }, "-=0.9")
          .from(".deal-bar", { scaleX: 0, duration: 1.4, ease: "expo.inOut", stagger: 0.05 }, "-=0.8");
        gsap.to(".deal-orb", { rotate: 360, duration: 30, repeat: -1, ease: "none" });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="mx-auto max-w-[1440px] px-3 py-16 md:px-8">
      <div className="deal-box conic-border relative overflow-hidden rounded-[36px] bg-ember-gradient">
        <div className="grain absolute inset-0" />
        <div className="deal-orb pointer-events-none absolute -top-1/2 -left-1/4 size-[60rem] rounded-full bg-[conic-gradient(from_0deg,transparent,rgba(255,255,255,.12),transparent_30%)]" />
        <span className="ltr pointer-events-none absolute -bottom-10 left-0 font-display text-[22vw] leading-none text-black/15 italic select-none lg:text-[14vw]">
          Sale
        </span>

        <div className="relative grid gap-10 p-6 md:p-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.6fr)] lg:items-center lg:gap-6 lg:p-14">
          <div className="deal-copy">
            <p className="flex items-center gap-2 text-sm font-bold">
              <span className="grid size-8 place-items-center rounded-full bg-black/25">
                <Zap className="size-4 fill-cream" />
              </span>
              تخفیف‌های ویژه‌ی دی مد
            </p>
            <h2 className="mt-5 text-5xl leading-[1.1] font-black md:text-7xl">
              فرصت‌ها،
              <br />
              محدودند.
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-7 text-cream/85">
              تا ۳۵٪ تخفیف روی منتخب کالکشن؛ تعداد محدود است و زمان هم. وقتی تمام شود، دیگر برنمی‌گردد.
            </p>
            <div className="mt-8">
              <Countdown hours={24} />
            </div>
            <Link
              href="/shop?deal=1"
              className="group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm font-bold transition hover:bg-cream hover:text-ink"
            >
              همه‌ی پیشنهادهای ویژه
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>

          <div className="min-w-0">
            <div className="mb-5 flex items-center justify-between gap-4">
              <p className="flex items-center gap-2 text-xs font-bold text-cream/85">
                <MoveHorizontal className="size-4" />
                <span>
                  {faNum(deals.length)} پیشنهاد فعال
                  <span className="font-normal text-cream/65 max-md:hidden"> · بکشید یا از فلش‌ها استفاده کنید</span>
                </span>
              </p>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => page(-1)}
                  disabled={edges.start}
                  aria-label="پیشنهاد قبلی"
                  className="grid size-11 place-items-center rounded-full bg-black/25 backdrop-blur-md transition hover:bg-ink active:scale-95 disabled:pointer-events-none disabled:opacity-35"
                >
                  <ChevronRight className="size-5" />
                </button>
                <button
                  type="button"
                  onClick={() => page(1)}
                  disabled={edges.end}
                  aria-label="پیشنهاد بعدی"
                  className="grid size-11 place-items-center rounded-full bg-cream text-ink transition hover:bg-ink hover:text-cream active:scale-95 disabled:pointer-events-none disabled:opacity-35"
                >
                  <ChevronLeft className="size-5" />
                </button>
              </div>
            </div>

            <div
              ref={ref}
              data-lenis-prevent-wheel
              className={cn(
                "no-scrollbar -mx-6 flex gap-4 overflow-x-auto px-6 pb-2 select-none md:-mx-12 md:px-12 lg:mx-0 lg:px-0",
                dragging ? "cursor-grabbing snap-none" : "cursor-grab snap-x snap-mandatory",
              )}
            >
              {deals.map((p) => (
                <DealCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
