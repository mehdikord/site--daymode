"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { BadgeCheck, Heart, Minus, Plus, Ruler, RotateCcw, Share2, ShoppingBag, Star, Truck, X, Zap } from "lucide-react";
import { toast } from "sonner";
import { discountPercent, getCategory, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { faNum, toman } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Price } from "../product-card";
import { Countdown } from "../countdown";
import { Dialog, DialogContent, DialogTitle } from "../ui/dialog";

function Gallery({ product: p }: { product: Product }) {
  const [idx, setIdx] = useState(0);
  const [zoom, setZoom] = useState<{ x: number; y: number } | null>(null);
  const frame = useRef<HTMLDivElement>(null);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const r = frame.current!.getBoundingClientRect();
    setZoom({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };

  return (
    <div className="flex flex-col-reverse gap-4 md:flex-row">
      <div className="no-scrollbar flex gap-3 overflow-x-auto md:w-24 md:flex-col md:overflow-visible">
        {p.images.map((src, i) => (
          <button
            key={src + i}
            onClick={() => setIdx(i)}
            aria-label={`تصویر ${i + 1}`}
            className={cn(
              "relative aspect-[3/4] w-20 shrink-0 overflow-hidden rounded-xl transition-all duration-500 md:w-full",
              i === idx ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : "opacity-50 hover:opacity-100",
            )}
          >
            <Image src={src} alt="" fill sizes="96px" className="object-cover" />
          </button>
        ))}
      </div>

      <div
        ref={frame}
        onPointerMove={onMove}
        onPointerLeave={() => setZoom(null)}
        className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-[28px] bg-muted"
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={idx}
            className="absolute inset-0"
            initial={{ clipPath: "inset(0 0 0 100%)" }}
            animate={{ clipPath: "inset(0 0 0 0%)" }}
            exit={{ opacity: 0.6 }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            <Image
              src={p.images[idx]}
              alt={p.name}
              fill
              priority
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover transition-transform duration-300 ease-out"
              style={zoom ? { transform: "scale(1.8)", transformOrigin: `${zoom.x}% ${zoom.y}%` } : undefined}
            />
          </motion.div>
        </AnimatePresence>
        <div className="pointer-events-none absolute start-5 top-5 flex flex-col items-start gap-2">
          {p.oldPrice && (
            <span className="rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-primary-foreground">
              {faNum(discountPercent(p))}٪ تخفیف
            </span>
          )}
          {p.isNew && <span className="rounded-full bg-cream px-3 py-1.5 text-xs font-bold text-ink">جدید</span>}
        </div>
        <span className="ltr pointer-events-none absolute bottom-5 left-5 rounded-full bg-black/40 px-3 py-1.5 font-display text-sm italic backdrop-blur">
          {String(idx + 1).padStart(2, "0")} / {String(p.images.length).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}

const sizeRows = [
  ["XS", "۳۴", "۸۰-۸۴", "۶۲-۶۶", "۸۶-۹۰"],
  ["S", "۳۶", "۸۴-۸۸", "۶۶-۷۰", "۹۰-۹۴"],
  ["M", "۳۸", "۸۸-۹۲", "۷۰-۷۴", "۹۴-۹۸"],
  ["L", "۴۰", "۹۲-۹۸", "۷۴-۸۰", "۹۸-۱۰۴"],
  ["XL", "۴۲", "۹۸-۱۰۴", "۸۰-۸۶", "۱۰۴-۱۱۰"],
  ["XXL", "۴۴", "۱۰۴-۱۱۰", "۸۶-۹۲", "۱۱۰-۱۱۶"],
];

export function ProductView({ product: p }: { product: Product }) {
  const { add, setOpen, wishlist, toggleWish } = useCart();
  const [color, setColor] = useState(p.colors[0]);
  const [size, setSize] = useState<string | null>(p.sizes.length === 1 ? p.sizes[0] : null);
  const [qty, setQty] = useState(1);
  const [guide, setGuide] = useState(false);
  const [sizeError, setSizeError] = useState(false);
  const wished = wishlist.includes(p.slug);

  const addToCart = () => {
    if (!size) {
      setSizeError(true);
      toast.error("لطفاً سایز را انتخاب کنید");
      return;
    }
    add(p.slug, color.name, size, qty);
    setOpen(true);
  };

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: p.name, url: location.href });
      else {
        await navigator.clipboard.writeText(location.href);
        toast.success("لینک محصول کپی شد");
      }
    } catch {}
  };

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Gallery product={p} />

        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="flex items-center justify-between">
            <p className="text-sm text-ember">{getCategory(p.category)?.name}</p>
            <div className="flex gap-2">
              <button onClick={share} className="grid size-10 place-items-center rounded-full border border-border transition hover:border-primary" aria-label="اشتراک‌گذاری">
                <Share2 className="size-4" />
              </button>
              <button
                onClick={() => toggleWish(p.slug)}
                aria-pressed={wished}
                className="grid size-10 place-items-center rounded-full border border-border transition hover:border-primary"
                aria-label="علاقه‌مندی"
              >
                <Heart className={cn("size-4", wished && "fill-primary text-primary")} />
              </button>
            </div>
          </div>
          <h1 className="mt-3 text-4xl leading-tight font-black md:text-5xl">{p.name}</h1>
          <p className="ltr mt-1 text-end font-display text-2xl text-muted-foreground italic">{p.en}</p>

          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <a href="#reviews" className="flex items-center gap-1.5 hover:text-ember">
              <span className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className={cn("size-4", i < Math.round(p.rating) ? "fill-ember text-ember" : "text-white/20")} />
                ))}
              </span>
              {faNum(p.rating)} · {faNum(p.reviews)} نظر
            </a>
            <span className="text-muted-foreground">{faNum(p.sold)}+ نفر خریده‌اند</span>
          </div>

          <div className="mt-7 flex items-end gap-4 border-y border-border py-6">
            <Price value={p.price} className="text-4xl font-black" />
            {p.oldPrice && (
              <div className="pb-1">
                <del className="block text-sm text-muted-foreground tabular-nums">{toman(p.oldPrice)}</del>
                <span className="text-xs font-bold text-ember">{toman(p.oldPrice - p.price)} تومان سود شما</span>
              </div>
            )}
          </div>

          {p.deal && (
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-ember-gradient p-4">
              <span className="flex items-center gap-2 text-sm font-bold">
                <Zap className="size-4 fill-cream" /> پیشنهاد ویژه تا
              </span>
              <Countdown hours={p.deal.hours} variant="small" />
            </div>
          )}

          <p className="mt-6 leading-8 text-muted-foreground">{p.short}</p>

          {/* Color */}
          <div className="mt-8">
            <p className="mb-3 text-sm">
              رنگ: <b>{color.name}</b>
            </p>
            <div className="flex gap-3">
              {p.colors.map((c) => (
                <button
                  key={c.hex}
                  onClick={() => setColor(c)}
                  aria-label={c.name}
                  aria-pressed={color.hex === c.hex}
                  className={cn(
                    "size-11 rounded-full ring-1 ring-white/15 transition-all duration-300",
                    color.hex === c.hex ? "scale-110 ring-2 ring-primary ring-offset-[3px] ring-offset-background" : "hover:scale-105",
                  )}
                  style={{ background: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Size */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <p className={cn("text-sm", sizeError && "text-destructive")}>
                سایز: <b>{size ?? "انتخاب کنید"}</b>
              </p>
              <button onClick={() => setGuide(true)} className="flex items-center gap-1.5 text-xs text-muted-foreground underline-offset-4 hover:text-ember hover:underline">
                <Ruler className="size-3.5" /> راهنمای سایز
              </button>
            </div>
            <motion.div
              animate={sizeError ? { x: [0, -8, 8, -5, 5, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="ltr flex flex-wrap justify-end gap-2"
            >
              {p.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSize(s);
                    setSizeError(false);
                  }}
                  aria-pressed={size === s}
                  className={cn(
                    "h-12 min-w-14 rounded-xl border px-4 text-sm font-bold transition",
                    size === s ? "border-primary bg-primary text-primary-foreground" : sizeError ? "border-destructive/60" : "border-border hover:border-white/50",
                  )}
                >
                  {s}
                </button>
              ))}
            </motion.div>
          </div>

          {/* Qty + add */}
          <div className="mt-8 flex gap-3">
            <div className="flex h-14 items-center rounded-full border border-border">
              <button onClick={() => setQty((q) => Math.min(q + 1, 9))} className="grid h-full w-12 place-items-center" aria-label="افزایش">
                <Plus className="size-4" />
              </button>
              <span className="w-6 text-center font-bold tabular-nums">{faNum(qty)}</span>
              <button onClick={() => setQty((q) => Math.max(q - 1, 1))} className="grid h-full w-12 place-items-center" aria-label="کاهش">
                <Minus className="size-4" />
              </button>
            </div>
            <button
              onClick={addToCart}
              className="group relative flex h-14 flex-1 items-center justify-center gap-3 overflow-hidden rounded-full bg-primary text-base font-bold text-primary-foreground shadow-[0_16px_50px_-15px_rgba(210,81,27,.9)]"
            >
              <span className="absolute inset-0 translate-y-full bg-ember transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
              <ShoppingBag className="relative size-5" />
              <span className="relative">افزودن به سبد خرید</span>
            </button>
          </div>

          <ul className="mt-8 grid grid-cols-3 gap-3 text-center text-xs">
            {[
              { Icon: Truck, t: "ارسال سریع", s: "۱ تا ۴ روز کاری" },
              { Icon: RotateCcw, t: "۷ روز ضمانت", s: "بازگشت بی‌قید" },
              { Icon: BadgeCheck, t: "اصالت کالا", s: "تضمین کیفیت" },
            ].map(({ Icon, t, s }) => (
              <li key={t} className="rounded-2xl border border-border p-4">
                <Icon className="mx-auto size-5 text-ember" strokeWidth={1.5} />
                <p className="mt-2 font-bold">{t}</p>
                <p className="mt-0.5 text-muted-foreground">{s}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile sticky bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-3 border-t border-border bg-background/90 p-3 backdrop-blur-xl lg:hidden">
        <div className="min-w-0 flex-1 ps-2">
          <p className="truncate text-xs text-muted-foreground">{p.name}</p>
          <Price value={p.price} className="font-black" />
        </div>
        <button onClick={addToCart} className="flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-bold text-primary-foreground">
          <ShoppingBag className="size-4" /> افزودن به سبد
        </button>
      </div>

      <Dialog open={guide} onOpenChange={setGuide}>
        <DialogContent showCloseButton={false} className="max-w-[calc(100%-2rem)] gap-0 rounded-3xl border border-border bg-background p-0 sm:max-w-xl">
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <DialogTitle className="text-lg font-black">راهنمای انتخاب سایز</DialogTitle>
            <button onClick={() => setGuide(false)} className="grid size-9 place-items-center rounded-full border border-border" aria-label="بستن">
              <X className="size-4" />
            </button>
          </div>
          <div className="overflow-x-auto p-6">
            <table className="w-full text-center text-sm">
              <thead className="text-muted-foreground">
                <tr>
                  {["سایز", "سایز ایران", "دور سینه", "دور کمر", "دور باسن"].map((h) => (
                    <th key={h} className="pb-3 font-normal">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sizeRows.map((r) => (
                  <tr key={r[0]} className={cn("border-t border-border", size === r[0] && "bg-primary/10 text-ember")}>
                    {r.map((c, i) => (
                      <td key={i} className={cn("py-3 tabular-nums", i === 0 && "font-bold")}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-4 text-xs leading-6 text-muted-foreground">
              اندازه‌ها به سانتی‌متر است. اگر بین دو سایز هستید، سایز بزرگ‌تر را انتخاب کنید یا با مشاوران ما در تماس باشید.
            </p>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
