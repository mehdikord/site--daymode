"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, LayoutGrid, Rows3, SlidersHorizontal, X } from "lucide-react";
import { categories, COLORS, MATERIALS, SIZES, products, discountPercent } from "@/lib/data";
import { faNum, toman } from "@/lib/format";
import { cn } from "@/lib/utils";
import { ProductCard } from "../product-card";
import { Checkbox } from "../ui/checkbox";
import { Slider } from "../ui/slider";
import { Sheet, SheetContent, SheetTitle } from "../ui/sheet";
import { getLenis } from "../smooth-scroll";

export type SortKey = "featured" | "new" | "best" | "price-asc" | "price-desc" | "discount";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "featured", label: "پیشنهاد دی مد" },
  { key: "new", label: "جدیدترین" },
  { key: "best", label: "پرفروش‌ترین" },
  { key: "price-asc", label: "ارزان‌ترین" },
  { key: "price-desc", label: "گران‌ترین" },
  { key: "discount", label: "بیشترین تخفیف" },
];

const PRICE_MIN = 0;
const PRICE_MAX = 5_000_000;
const PER_PAGE = 9;
const ALL_SIZES = SIZES.filter((s) => products.some((p) => p.sizes.includes(s)));
const usedColors = Object.values(COLORS).filter((c) => products.some((p) => p.colors.some((pc) => pc.hex === c.hex)));
const usedMaterials = MATERIALS.filter((m) => products.some((p) => p.material === m));

type Filters = {
  cats: string[];
  colors: string[];
  materials: string[];
  sizes: string[];
  price: [number, number];
  deal: boolean;
  inStock: boolean;
};

export function ShopBrowser({
  initialCats,
  initialSort,
  initialDeal,
}: {
  initialCats: string[];
  initialSort: SortKey;
  initialDeal: boolean;
}) {
  const [f, setF] = useState<Filters>({
    cats: initialCats,
    colors: [],
    materials: [],
    sizes: [],
    price: [PRICE_MIN, PRICE_MAX],
    deal: initialDeal,
    inStock: false,
  });
  const [sort, setSort] = useState<SortKey>(SORTS.some((s) => s.key === initialSort) ? initialSort : "featured");
  const [page, setPage] = useState(1);
  const [dense, setDense] = useState(false);
  const [drawer, setDrawer] = useState(false);

  const update = (patch: Partial<Filters>) => {
    setF((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };
  const toggle = (key: "cats" | "colors" | "materials" | "sizes", v: string) =>
    update({ [key]: f[key].includes(v) ? f[key].filter((x) => x !== v) : [...f[key], v] } as Partial<Filters>);

  const filtered = useMemo(() => {
    const list = products.filter(
      (p) =>
        (!f.cats.length || f.cats.includes(p.category)) &&
        (!f.colors.length || p.colors.some((c) => f.colors.includes(c.hex))) &&
        (!f.materials.length || f.materials.includes(p.material)) &&
        (!f.sizes.length || p.sizes.some((s) => f.sizes.includes(s))) &&
        p.price >= f.price[0] &&
        p.price <= f.price[1] &&
        (!f.deal || !!p.oldPrice),
    );
    const s = [...list];
    switch (sort) {
      case "new":
        s.sort((a, b) => Number(!!b.isNew) - Number(!!a.isNew) || b.id - a.id);
        break;
      case "best":
        s.sort((a, b) => b.sold - a.sold);
        break;
      case "price-asc":
        s.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        s.sort((a, b) => b.price - a.price);
        break;
      case "discount":
        s.sort((a, b) => discountPercent(b) - discountPercent(a));
        break;
      default:
        s.sort((a, b) => b.rating * 100 + b.reviews / 10 - (a.rating * 100 + a.reviews / 10));
    }
    return s;
  }, [f, sort]);

  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const current = Math.min(page, pages);
  const visible = filtered.slice((current - 1) * PER_PAGE, current * PER_PAGE);

  const goPage = (n: number) => {
    setPage(n);
    const top = document.getElementById("shop-grid");
    if (top) {
      const y = top.getBoundingClientRect().top + window.scrollY - 140;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(y, { duration: 1 });
      else window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  const chips = [
    ...f.cats.map((c) => ({ label: categories.find((x) => x.slug === c)?.name ?? c, clear: () => toggle("cats", c) })),
    ...f.colors.map((c) => ({ label: usedColors.find((x) => x.hex === c)?.name ?? c, clear: () => toggle("colors", c) })),
    ...f.materials.map((m) => ({ label: m, clear: () => toggle("materials", m) })),
    ...f.sizes.map((s) => ({ label: `سایز ${s}`, clear: () => toggle("sizes", s) })),
    ...(f.deal ? [{ label: "فقط تخفیف‌دار", clear: () => update({ deal: false }) }] : []),
    ...(f.price[0] > PRICE_MIN || f.price[1] < PRICE_MAX
      ? [{ label: `${toman(f.price[0])} تا ${toman(f.price[1])}`, clear: () => update({ price: [PRICE_MIN, PRICE_MAX] }) }]
      : []),
  ];
  const resetAll = () =>
    update({ cats: [], colors: [], materials: [], sizes: [], price: [PRICE_MIN, PRICE_MAX], deal: false, inStock: false });

  const panel = (
    <div className="space-y-1">
      <Group title="دسته‌بندی">
        <ul className="space-y-3">
          {categories.map((c) => {
            const n = products.filter((p) => p.category === c.slug).length;
            const id = `cat-${c.slug}`;
            return (
              <li key={c.slug} className="flex items-center justify-between">
                <label htmlFor={id} className="flex cursor-pointer items-center gap-3 text-sm">
                  <Checkbox id={id} checked={f.cats.includes(c.slug)} onCheckedChange={() => toggle("cats", c.slug)} />
                  {c.name}
                </label>
                <span className="text-xs text-muted-foreground tabular-nums">{faNum(n)}</span>
              </li>
            );
          })}
        </ul>
      </Group>

      <Group title="محدوده قیمت (تومان)">
        <Slider
          min={PRICE_MIN}
          max={PRICE_MAX}
          step={250_000}
          value={f.price}
          onValueChange={(v) => update({ price: v as [number, number] })}
          className="mt-2 [&_[data-slot=slider-range]]:bg-primary [&_[data-slot=slider-thumb]]:size-4 [&_[data-slot=slider-thumb]]:border-primary"
        />
        <div className="mt-4 flex items-center justify-between gap-2 text-xs">
          <span className="rounded-lg border border-border px-3 py-2 tabular-nums">از {toman(f.price[0])}</span>
          <span className="rounded-lg border border-border px-3 py-2 tabular-nums">تا {toman(f.price[1])}</span>
        </div>
      </Group>

      <Group title="رنگ">
        <div className="flex flex-wrap gap-2.5">
          {usedColors.map((c) => {
            const on = f.colors.includes(c.hex);
            return (
              <button
                key={c.hex}
                onClick={() => toggle("colors", c.hex)}
                title={c.name}
                aria-label={c.name}
                aria-pressed={on}
                className={cn(
                  "relative size-8 rounded-full ring-1 ring-white/15 transition-all",
                  on ? "scale-110 ring-2 ring-primary ring-offset-2 ring-offset-background" : "hover:scale-110",
                )}
                style={{ background: c.hex }}
              />
            );
          })}
        </div>
      </Group>

      <Group title="جنس">
        <div className="flex flex-wrap gap-2">
          {usedMaterials.map((m) => (
            <Chip key={m} on={f.materials.includes(m)} onClick={() => toggle("materials", m)}>
              {m}
            </Chip>
          ))}
        </div>
      </Group>

      <Group title="سایز">
        <div className="ltr grid grid-cols-6 gap-1.5">
          {ALL_SIZES.map((s) => (
            <Chip key={s} on={f.sizes.includes(s)} onClick={() => toggle("sizes", s)} className="px-0">
              {s}
            </Chip>
          ))}
        </div>
      </Group>

      <Group title="ویژه">
        <label className="flex cursor-pointer items-center justify-between text-sm">
          فقط کالاهای تخفیف‌دار
          <button
            role="switch"
            aria-checked={f.deal}
            onClick={() => update({ deal: !f.deal })}
            className={cn("relative h-6 w-11 rounded-full transition-colors", f.deal ? "bg-primary" : "bg-white/15")}
          >
            <span className={cn("absolute top-1 size-4 rounded-full bg-cream transition-all", f.deal ? "start-6" : "start-1")} />
          </button>
        </label>
      </Group>
    </div>
  );

  return (
    <section className="mx-auto max-w-[1440px] px-5 pt-10 md:px-8">
      {/* Toolbar */}
      <div className="sticky top-20 z-30 -mx-5 mb-8 flex items-center justify-between gap-4 border-b border-border bg-background/85 px-5 py-4 backdrop-blur-xl md:-mx-8 md:px-8">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDrawer(true)}
            className="flex h-11 items-center gap-2 rounded-full border border-border px-5 text-sm font-bold lg:hidden"
          >
            <SlidersHorizontal className="size-4" /> فیلترها
            {chips.length > 0 && (
              <span className="grid size-5 place-items-center rounded-full bg-primary text-[11px]">{faNum(chips.length)}</span>
            )}
          </button>
          <p className="hidden text-sm text-muted-foreground sm:block">
            <b className="text-foreground">{faNum(filtered.length)}</b> محصول
          </p>
        </div>

        <div className="no-scrollbar hidden items-center gap-1 overflow-x-auto rounded-full border border-border p-1 xl:flex">
          {SORTS.map((s) => (
            <button
              key={s.key}
              onClick={() => {
                setSort(s.key);
                setPage(1);
              }}
              className={cn(
                "relative rounded-full px-4 py-2 text-sm whitespace-nowrap transition-colors",
                sort === s.key ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {sort === s.key && (
                <motion.span layoutId="sort-pill" className="absolute inset-0 rounded-full bg-primary" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
              )}
              <span className="relative">{s.label}</span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <label className="xl:hidden">
            <span className="sr-only">مرتب‌سازی</span>
            <select
              value={sort}
              onChange={(e) => {
                setSort(e.target.value as SortKey);
                setPage(1);
              }}
              className="h-11 rounded-full border border-border bg-background px-4 text-sm outline-none focus:border-primary"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
          <div className="hidden items-center rounded-full border border-border p-1 md:flex">
            <button
              onClick={() => setDense(false)}
              aria-label="نمای ۳ ستونه"
              className={cn("grid size-9 place-items-center rounded-full transition", !dense && "bg-white/10")}
            >
              <Rows3 className="size-4" />
            </button>
            <button
              onClick={() => setDense(true)}
              aria-label="نمای ۴ ستونه"
              className={cn("grid size-9 place-items-center rounded-full transition", dense && "bg-white/10")}
            >
              <LayoutGrid className="size-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-10 lg:grid-cols-[280px_1fr]">
        <aside className="hidden lg:block">
          <div className="sticky top-44 max-h-[calc(100vh-12rem)] overflow-y-auto pe-2" data-lenis-prevent>
            <div className="mb-2 flex items-center justify-between">
              <p className="text-lg font-black">فیلترها</p>
              {chips.length > 0 && (
                <button onClick={resetAll} className="text-xs text-ember hover:underline">
                  پاک کردن همه
                </button>
              )}
            </div>
            {panel}
          </div>
        </aside>

        <div id="shop-grid" className="min-w-0">
          {chips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2">
              {chips.map((c) => (
                <button
                  key={c.label}
                  onClick={c.clear}
                  className="group flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 py-1.5 ps-3.5 pe-2 text-xs"
                >
                  {c.label}
                  <X className="size-3.5 opacity-60 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          )}

          {visible.length === 0 ? (
            <div className="flex flex-col items-center rounded-3xl border border-dashed border-border py-24 text-center">
              <p className="font-display text-5xl text-ember italic">Oops.</p>
              <p className="mt-4 text-xl font-black">محصولی با این فیلترها پیدا نشد</p>
              <p className="mt-2 text-sm text-muted-foreground">کمی فیلترها را باز کن تا گزینه‌های بیشتری ببینی.</p>
              <button onClick={resetAll} className="mt-6 rounded-full bg-primary px-6 py-3 text-sm font-bold">
                حذف همه فیلترها
              </button>
            </div>
          ) : (
            <motion.div layout className={cn("grid grid-cols-2 gap-x-4 gap-y-10 md:gap-x-6", dense ? "md:grid-cols-3 xl:grid-cols-4" : "md:grid-cols-3")}>
              <AnimatePresence mode="popLayout">
                {visible.map((p, i) => (
                  <motion.div
                    key={p.slug}
                    layout
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.6, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <ProductCard product={p} priority={i < 3} sizes={dense ? "(min-width:1280px) 20vw, 45vw" : "(min-width:1024px) 26vw, 45vw"} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}

          {pages > 1 && (
            <nav aria-label="صفحه‌بندی" className="mt-20 flex items-center justify-center gap-2">
              <button
                onClick={() => goPage(current - 1)}
                disabled={current === 1}
                className="grid size-12 place-items-center rounded-full border border-border transition hover:border-primary disabled:pointer-events-none disabled:opacity-30"
                aria-label="صفحه قبل"
              >
                <ChevronRight className="size-4" />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  onClick={() => goPage(n)}
                  aria-current={n === current ? "page" : undefined}
                  className={cn(
                    "grid size-12 place-items-center rounded-full text-sm font-bold transition",
                    n === current ? "bg-primary text-primary-foreground" : "border border-border hover:border-primary",
                  )}
                >
                  {faNum(n)}
                </button>
              ))}
              <button
                onClick={() => goPage(current + 1)}
                disabled={current === pages}
                className="grid size-12 place-items-center rounded-full border border-border transition hover:border-primary disabled:pointer-events-none disabled:opacity-30"
                aria-label="صفحه بعد"
              >
                <ChevronLeft className="size-4" />
              </button>
            </nav>
          )}
          <p className="mt-6 text-center text-xs text-muted-foreground">
            نمایش {faNum(visible.length)} از {faNum(filtered.length)} محصول — صفحه {faNum(current)} از {faNum(pages)}
          </p>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <Sheet open={drawer} onOpenChange={setDrawer}>
        <SheetContent side="bottom" showCloseButton={false} className="max-h-[88vh] rounded-t-3xl border-border bg-background p-0" data-lenis-prevent>
          <div className="flex items-center justify-between border-b border-border px-5 py-4">
            <SheetTitle className="text-lg font-black">فیلترها</SheetTitle>
            <button onClick={() => setDrawer(false)} className="grid size-10 place-items-center rounded-full border border-border" aria-label="بستن">
              <X className="size-4" />
            </button>
          </div>
          <div className="overflow-y-auto px-5">{panel}</div>
          <div className="grid grid-cols-[1fr_2fr] gap-3 border-t border-border p-4">
            <button onClick={resetAll} className="h-12 rounded-full border border-border text-sm font-bold">
              پاک کردن
            </button>
            <button onClick={() => setDrawer(false)} className="h-12 rounded-full bg-primary text-sm font-bold text-primary-foreground">
              نمایش {faNum(filtered.length)} محصول
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </section>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details open className="group border-b border-border py-5 [&_summary::-webkit-details-marker]:hidden">
      <summary className="mb-4 flex cursor-pointer list-none items-center justify-between text-sm font-bold">
        {title}
        <ChevronLeft className="size-4 text-muted-foreground transition-transform group-open:-rotate-90" />
      </summary>
      {children}
    </details>
  );
}

function Chip({ on, onClick, children, className }: { on: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={on}
      className={cn(
        "h-9 rounded-full border px-4 text-xs transition",
        on ? "border-primary bg-primary text-primary-foreground" : "border-border hover:border-white/40",
        className,
      )}
    >
      {children}
    </button>
  );
}
