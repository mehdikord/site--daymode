"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { toast } from "sonner";
import { discountPercent, getCategory, type Product } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { faNum, toman } from "@/lib/format";
import { cn } from "@/lib/utils";

export function Price({ value, className, unit = true }: { value: number; className?: string; unit?: boolean }) {
  return (
    <span className={cn("tabular-nums", className)}>
      {toman(value)}
      {unit && <span className="ms-1 text-[0.72em] font-normal opacity-70">تومان</span>}
    </span>
  );
}

export function ProductCard({
  product: p,
  className,
  priority,
  sizes = "(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw",
  rank,
}: {
  product: Product;
  className?: string;
  priority?: boolean;
  sizes?: string;
  rank?: number;
}) {
  const { add, wishlist, toggleWish, setOpen } = useCart();
  const off = discountPercent(p);
  const wished = wishlist.includes(p.slug);

  const quickAdd = () => {
    add(p.slug, p.colors[0].name, p.sizes[Math.min(1, p.sizes.length - 1)]);
    toast.success("به سبد خرید اضافه شد", {
      description: p.name,
      action: { label: "مشاهده سبد", onClick: () => setOpen(true) },
    });
  };

  return (
    <article className={cn("group relative @container", className)}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-muted">
        <Link href={`/product/${p.slug}`} aria-label={p.name} className="absolute inset-0 z-[1]" />
        <Image
          src={p.images[0]}
          alt={p.name}
          fill
          priority={priority}
          sizes={sizes}
          className="object-cover transition-[transform,opacity] duration-[1.2s] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-[1.06] group-hover:opacity-0"
        />
        <Image
          src={p.images[1] ?? p.images[0]}
          alt=""
          fill
          sizes={sizes}
          className="scale-[1.1] object-cover opacity-0 transition-[transform,opacity] duration-[1.2s] ease-[cubic-bezier(.2,.7,.1,1)] group-hover:scale-100 group-hover:opacity-100"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100" />

        <div className="pointer-events-none absolute start-3 top-3 z-[2] flex flex-col items-start gap-1.5">
          {off > 0 && (
            <span className="rounded-full bg-primary px-2.5 py-1 text-[11px] font-bold text-primary-foreground">
              {faNum(off)}٪ تخفیف
            </span>
          )}
          {p.isNew && (
            <span className="rounded-full bg-cream px-2.5 py-1 text-[11px] font-bold text-ink">جدید</span>
          )}
        </div>

        {rank && (
          <span className="pointer-events-none absolute bottom-2 start-4 z-[2] font-display text-7xl leading-none text-cream/90 italic drop-shadow-[0_4px_20px_rgba(0,0,0,.5)]">
            {String(rank).padStart(2, "0")}
          </span>
        )}

        <button
          type="button"
          onClick={() => toggleWish(p.slug)}
          aria-label={wished ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          aria-pressed={wished}
          className="absolute end-3 top-3 z-[2] grid size-10 place-items-center rounded-full bg-black/30 backdrop-blur-md transition hover:bg-black/50 active:scale-90"
        >
          <Heart className={cn("size-[18px] transition", wished ? "fill-primary text-primary" : "text-cream")} />
        </button>

        <button
          type="button"
          onClick={quickAdd}
          className="absolute inset-x-3 bottom-3 z-[2] flex translate-y-3 items-center justify-center gap-2 rounded-full bg-cream py-3 text-sm font-bold text-ink opacity-0 transition-all duration-500 ease-[cubic-bezier(.2,.7,.1,1)] group-hover:translate-y-0 group-hover:opacity-100 hover:bg-primary hover:text-primary-foreground focus-visible:translate-y-0 focus-visible:opacity-100 max-md:hidden"
        >
          <Plus className="size-4" /> افزودن سریع
        </button>
      </div>

      <div className="mt-4 flex flex-col gap-2 @[16rem]:flex-row @[16rem]:items-start @[16rem]:justify-between @[16rem]:gap-3">
        <div className="min-w-0">
          <p className="mb-1 text-[11px] tracking-wide text-muted-foreground">{getCategory(p.category)?.name}</p>
          <h3 className="truncate text-[15px] font-bold">
            <Link href={`/product/${p.slug}`} className="transition-colors hover:text-ember">
              {p.name}
            </Link>
          </h3>
          <div className="mt-2 flex items-center gap-1.5">
            {p.colors.slice(0, 4).map((c) => (
              <span key={c.hex} title={c.name} className="size-3 rounded-full ring-1 ring-white/20" style={{ background: c.hex }} />
            ))}
          </div>
        </div>
        <div className="flex shrink-0 flex-row-reverse items-baseline justify-end gap-2 @[16rem]:block @[16rem]:text-end">
          {p.oldPrice && (
            <del className="block text-xs text-muted-foreground/70 tabular-nums">{toman(p.oldPrice)}</del>
          )}
          <Price value={p.price} className="text-[15px] font-bold" />
        </div>
      </div>
    </article>
  );
}
