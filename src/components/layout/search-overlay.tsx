"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Search, X } from "lucide-react";
import { categories, getCategory, products } from "@/lib/data";
import { getLenis } from "../smooth-scroll";
import { Price } from "../product-card";

const trending = ["هودی", "نیم‌زیپ", "دورس", "جاگر", "بافت", "لگ"];

const norm = (s: string) => s.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/‌/g, " ").toLowerCase().trim();

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => inputRef.current?.focus(), 250);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const n = norm(q);
    if (!n) return [];
    return products
      .filter((p) =>
        [p.name, p.en, p.material, getCategory(p.category)?.name ?? "", p.short].some((f) => norm(f).includes(n)),
      )
      .slice(0, 8);
  }, [q]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="جستجو در دی مد"
          className="fixed inset-0 z-[70] overflow-y-auto bg-ink/95 backdrop-blur-2xl"
          data-lenis-prevent
          initial={{ clipPath: "inset(0 0 100% 0)" }}
          animate={{ clipPath: "inset(0 0 0% 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="pointer-events-none absolute -top-40 left-1/2 size-[42rem] -translate-x-1/2 rounded-full bg-primary/20 blur-[140px]" />
          <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-20 md:px-8">
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl italic">
                Day<span className="text-primary">·</span>Mode
              </span>
              <button
                onClick={onClose}
                className="group grid size-12 place-items-center rounded-full border border-border transition hover:border-primary hover:bg-primary"
                aria-label="بستن جستجو"
              >
                <X className="size-5 transition-transform duration-500 group-hover:rotate-90" />
              </button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="mt-16 md:mt-24"
            >
              <p className="mb-6 text-sm tracking-[0.3em] text-ember">دنبال چه استایلی هستی؟</p>
              <label className="group relative flex items-center gap-4 border-b border-border pb-5 focus-within:border-primary">
                <Search className="size-8 shrink-0 text-muted-foreground md:size-10" />
                <input
                  ref={inputRef}
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="جستجوی محصول، دسته‌بندی، جنس…"
                  className="w-full bg-transparent text-3xl font-black outline-none placeholder:text-muted-foreground/40 md:text-6xl"
                />
                <span className="absolute -bottom-px right-0 h-px w-0 bg-primary transition-all duration-700 group-focus-within:w-full" />
              </label>
            </motion.div>

            {q && (
              <div className="mt-10">
                <p className="mb-5 text-sm text-muted-foreground">
                  {results.length ? `${results.length.toLocaleString("fa-IR")} نتیجه برای «${q}»` : `نتیجه‌ای برای «${q}» پیدا نشد.`}
                </p>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {results.map((p, i) => (
                    <motion.div
                      key={p.slug}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.5 }}
                    >
                      <Link href={`/product/${p.slug}`} onClick={onClose} className="group block">
                        <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted">
                          <Image src={p.images[0]} alt={p.name} fill sizes="25vw" className="object-cover transition duration-700 group-hover:scale-105" />
                        </div>
                        <p className="mt-3 text-sm font-bold group-hover:text-ember">{p.name}</p>
                        <Price value={p.price} className="text-sm text-muted-foreground" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {!q && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="mt-12 grid gap-12 md:grid-cols-[1fr_1.4fr]"
              >
                <div>
                  <p className="mb-5 text-xs tracking-[0.3em] text-muted-foreground">جستجوهای پرطرفدار</p>
                  <div className="flex flex-wrap gap-2.5">
                    {trending.map((t) => (
                      <button
                        key={t}
                        onClick={() => setQ(t)}
                        className="rounded-full border border-border px-5 py-2.5 text-sm transition hover:border-primary hover:text-ember"
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <p className="mb-5 text-xs tracking-[0.3em] text-muted-foreground">دسته‌بندی‌ها</p>
                  <div className="grid grid-cols-3 gap-3">
                    {categories.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/shop?cat=${c.slug}`}
                        onClick={onClose}
                        className="group relative aspect-square overflow-hidden rounded-xl"
                      >
                        <Image src={c.image} alt={c.name} fill sizes="15vw" className="object-cover transition duration-700 group-hover:scale-110" />
                        <span className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                        <span className="absolute inset-x-3 bottom-3 flex items-center justify-between text-sm font-bold">
                          {c.name}
                          <ArrowLeft className="size-4 -translate-x-2 opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
