"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Star, ThumbsUp } from "lucide-react";
import { toast } from "sonner";
import { productReviews, type Product } from "@/lib/data";
import { faNum } from "@/lib/format";
import { cn } from "@/lib/utils";

const dist = [72, 19, 6, 2, 1];

export function ProductTabs({ product: p }: { product: Product }) {
  const tabs = [
    { key: "desc", label: "توضیحات" },
    { key: "spec", label: "مشخصات و نگهداری" },
    { key: "reviews", label: `نظرات (${faNum(p.reviews)})` },
    { key: "ship", label: "ارسال و مرجوعی" },
  ];
  const [tab, setTab] = useState("desc");
  const [rating, setRating] = useState(0);

  return (
    <section id="reviews" className="mt-28 scroll-mt-32">
      <div className="no-scrollbar flex gap-1 overflow-x-auto border-b border-border" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={cn("relative px-5 py-4 text-sm font-bold whitespace-nowrap transition md:px-8 md:text-base", tab === t.key ? "text-foreground" : "text-muted-foreground hover:text-foreground")}
          >
            {t.label}
            {tab === t.key && <motion.span layoutId="tab-line" className="absolute inset-x-0 -bottom-px h-0.5 bg-primary" />}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.4 }}
          className="py-12"
          role="tabpanel"
        >
          {tab === "desc" && (
            <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
              <div>
                <h3 className="text-2xl font-black">داستان این طرح</h3>
                <p className="mt-5 leading-9 text-muted-foreground">{p.description}</p>
              </div>
              <ul className="space-y-3 rounded-3xl border border-border bg-card/60 p-7">
                {p.details.map((d) => (
                  <li key={d} className="flex items-center gap-3 text-sm">
                    <span className="grid size-6 place-items-center rounded-full bg-primary/15">
                      <Check className="size-3.5 text-ember" />
                    </span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "spec" && (
            <div className="grid gap-10 md:grid-cols-2">
              <dl className="divide-y divide-border rounded-3xl border border-border">
                {[
                  ["جنس", p.material],
                  ["رنگ‌بندی", p.colors.map((c) => c.name).join("، ")],
                  ["سایزبندی", p.sizes.join(" / ")],
                  ["کد محصول", `DM-${String(p.id).padStart(4, "0")}`],
                  ["فروشنده", "گالری دی مد، گرگان"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-4 px-6 py-4 text-sm">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-end font-bold">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <h3 className="mb-4 font-black">نکات نگهداری</h3>
                <ul className="space-y-3 text-sm text-muted-foreground">
                  {p.care.map((c) => (
                    <li key={c} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-ember" />
                      {c}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {tab === "reviews" && (
            <div className="grid gap-12 lg:grid-cols-[340px_1fr]">
              <div className="space-y-8">
                <div className="rounded-3xl border border-border bg-card/60 p-7">
                  <div className="flex items-end gap-3">
                    <span className="text-6xl font-black">{faNum(p.rating)}</span>
                    <span className="pb-2 text-sm text-muted-foreground">از ۵</span>
                  </div>
                  <div className="mt-6 space-y-2.5">
                    {dist.map((d, i) => (
                      <div key={i} className="flex items-center gap-3 text-xs">
                        <span className="w-3 tabular-nums">{faNum(5 - i)}</span>
                        <Star className="size-3 fill-ember text-ember" />
                        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                          <motion.span
                            className="block h-full rounded-full bg-ember"
                            initial={{ width: 0 }}
                            animate={{ width: `${d}%` }}
                            transition={{ duration: 1, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </span>
                        <span className="w-8 text-muted-foreground tabular-nums">{faNum(d)}٪</span>
                      </div>
                    ))}
                  </div>
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!rating) return toast.error("لطفاً امتیاز خود را انتخاب کنید");
                    toast.success("نظر شما ثبت شد", { description: "پس از بررسی نمایش داده می‌شود." });
                    (e.target as HTMLFormElement).reset();
                    setRating(0);
                  }}
                  className="rounded-3xl border border-border p-7"
                >
                  <p className="font-black">نظر خود را بنویسید</p>
                  <div className="mt-4 flex gap-1" role="radiogroup" aria-label="امتیاز">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} ستاره`} role="radio" aria-checked={rating === n}>
                        <Star className={cn("size-7 transition", n <= rating ? "fill-ember text-ember" : "text-white/20 hover:text-ember/60")} />
                      </button>
                    ))}
                  </div>
                  <textarea
                    required
                    rows={4}
                    placeholder="تجربه‌ی شما از این محصول…"
                    className="mt-4 w-full resize-none rounded-2xl border border-border bg-transparent p-4 text-sm outline-none focus:border-primary"
                  />
                  <button className="mt-3 h-12 w-full rounded-full bg-cream text-sm font-bold text-ink transition hover:bg-primary hover:text-primary-foreground">
                    ثبت نظر
                  </button>
                </form>
              </div>

              <ul className="space-y-5">
                {productReviews.map((r) => (
                  <li key={r.name} className="rounded-3xl border border-border p-7">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <span className="grid size-11 place-items-center rounded-full bg-primary/15 font-black text-ember">{r.name.charAt(0)}</span>
                        <div>
                          <p className="font-bold">{r.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {r.city} · {r.date}
                            {r.size && <> · سایز خریداری‌شده: {r.size}</>}
                          </p>
                        </div>
                      </div>
                      <span className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star key={i} className={cn("size-4", i < r.rating ? "fill-ember text-ember" : "text-white/20")} />
                        ))}
                      </span>
                    </div>
                    <p className="mt-5 leading-8 text-cream/85">{r.text}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1 rounded-full bg-emerald-500/10 px-3 py-1 text-emerald-400">
                        <Check className="size-3" /> خریدار این محصول
                      </span>
                      <button className="flex items-center gap-1 hover:text-foreground">
                        <ThumbsUp className="size-3.5" /> مفید بود
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab === "ship" && (
            <div className="grid gap-6 md:grid-cols-3">
              {[
                ["ارسال گرگان", "پیک اختصاصی دی مد، تحویل ظرف ۲۴ ساعت کاری. هزینه ۹۵ هزار تومان و رایگان بالای ۳ میلیون."],
                ["ارسال شهرستان", "پست پیشتاز و تیپاکس، تحویل ۲ تا ۴ روز کاری با کد رهگیری پیامکی."],
                ["مرجوعی ۷ روزه", "در صورت عدم رضایت، تا ۷ روز پس از تحویل کالا را بدون پوشیدن و با برچسب سالم بازگردانید."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-3xl border border-border p-7">
                  <p className="font-black">{t}</p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">{d}</p>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
