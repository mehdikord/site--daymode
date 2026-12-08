"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Heart, Lock, ShoppingBag, Trash2 } from "lucide-react";
import { shippingCost, useCart } from "@/lib/cart";
import { bestSellers, getCategory } from "@/lib/data";
import { faNum } from "@/lib/format";
import { Crumbs } from "../page-hero";
import { Price, ProductCard } from "../product-card";
import { FreeShippingBar, QtyControl } from "../layout/cart-drawer";
import { CouponField, Totals } from "./order-summary";

export function CartPageView() {
  const { lines, subtotal, setQty, remove, toggleWish, wishlist, count, hydrated, clear } = useCart();

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-32 md:px-8 md:pt-40">
      <Crumbs items={[{ href: "/", label: "خانه" }, { label: "سبد خرید" }]} />
      <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-5xl font-black md:text-7xl">
          سبد خرید
          <span className="ms-4 align-middle text-xl font-medium text-ember md:text-2xl">
            {hydrated ? `${faNum(count)} کالا` : ""}
          </span>
        </h1>
        {lines.length > 0 && (
          <button onClick={clear} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-destructive">
            <Trash2 className="size-4" /> خالی کردن سبد
          </button>
        )}
      </div>

      {!hydrated ? (
        <div className="mt-12 h-80 animate-pulse rounded-3xl bg-white/[0.03]" />
      ) : lines.length === 0 ? (
        <div className="mt-12">
          <div className="grain relative overflow-hidden rounded-[36px] border border-border bg-card px-6 py-24 text-center">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_70%_at_50%_100%,rgba(210,81,27,.35),transparent)]" />
            <div className="relative mx-auto grid size-32 place-items-center rounded-full border border-dashed border-primary/50">
              <ShoppingBag className="size-12 text-ember" strokeWidth={1.2} />
            </div>
            <p className="relative mt-8 text-3xl font-black md:text-4xl">سبد خرید شما خالی است</p>
            <p className="relative mt-3 text-muted-foreground">هنوز چیزی انتخاب نکرده‌ای؛ کالکشن جدید منتظر توست.</p>
            <Link href="/shop" className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold transition hover:bg-ember">
              رفتن به فروشگاه <ArrowLeft className="size-4" />
            </Link>
          </div>
          <p className="mt-20 mb-8 text-2xl font-black">پرفروش‌های این هفته</p>
          <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6">
            {bestSellers.slice(0, 4).map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_400px]">
          <div>
            <FreeShippingBar subtotal={subtotal} />
            <div className="mt-6 hidden grid-cols-[1fr_140px_160px_40px] gap-4 border-b border-border pb-3 text-xs text-muted-foreground md:grid">
              <span>محصول</span>
              <span className="text-center">تعداد</span>
              <span className="text-end">قیمت</span>
              <span />
            </div>
            <ul>
              <AnimatePresence initial={false}>
                {lines.map((l) => (
                  <motion.li
                    key={l.key}
                    layout
                    exit={{ opacity: 0, x: -80, height: 0 }}
                    transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-4 border-b border-border py-6 md:grid-cols-[1fr_140px_160px_40px] md:gap-4"
                  >
                    <div className="col-span-2 flex items-center gap-5 md:col-span-1">
                      <Link href={`/product/${l.slug}`} className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-2xl bg-muted md:w-28">
                        <Image src={l.product.images[0]} alt={l.product.name} fill sizes="112px" className="object-cover transition duration-700 hover:scale-110" />
                      </Link>
                      <div className="min-w-0">
                        <p className="text-xs text-muted-foreground">{getCategory(l.product.category)?.name}</p>
                        <Link href={`/product/${l.slug}`} className="mt-1 block text-lg font-black hover:text-ember">
                          {l.product.name}
                        </Link>
                        <p className="mt-2 flex flex-wrap gap-2 text-xs">
                          <span className="rounded-full border border-border px-2.5 py-1">رنگ: {l.color}</span>
                          <span className="rounded-full border border-border px-2.5 py-1">
                            سایز: <span className="ltr inline-block">{l.size}</span>
                          </span>
                        </p>
                        <button
                          onClick={() => toggleWish(l.slug)}
                          className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-ember"
                        >
                          <Heart className={`size-3.5 ${wishlist.includes(l.slug) ? "fill-primary text-primary" : ""}`} />
                          {wishlist.includes(l.slug) ? "در علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
                        </button>
                      </div>
                    </div>
                    <div className="md:justify-self-center">
                      <QtyControl qty={l.qty} onChange={(n) => setQty(l.key, n)} />
                    </div>
                    <div className="text-end">
                      {l.product.oldPrice && (
                        <del className="block text-xs text-muted-foreground tabular-nums">{(l.product.oldPrice * l.qty).toLocaleString("fa-IR")}</del>
                      )}
                      <Price value={l.product.price * l.qty} className="text-lg font-black" />
                    </div>
                    <button
                      onClick={() => remove(l.key)}
                      className="col-span-2 flex items-center justify-center gap-2 rounded-full border border-border py-2 text-xs text-muted-foreground transition hover:border-destructive hover:text-destructive md:col-span-1 md:size-10 md:p-0"
                      aria-label="حذف از سبد"
                    >
                      <Trash2 className="size-4" />
                      <span className="md:hidden">حذف</span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <Link href="/shop" className="mt-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-ember">
              <ArrowLeft className="size-4 rotate-180" /> ادامه خرید
            </Link>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="conic-border rounded-[28px] bg-card p-7">
              <p className="text-xl font-black">خلاصه سفارش</p>
              <div className="mt-6">
                <Totals shipping={shippingCost(subtotal) === 0 ? 0 : null} />
              </div>
              <div className="mt-6">
                <CouponField />
              </div>
              <Link
                href="/checkout"
                className="group mt-6 flex h-14 items-center justify-center gap-3 rounded-full bg-primary font-bold text-primary-foreground shadow-[0_16px_50px_-15px_rgba(210,81,27,.9)] transition hover:bg-ember"
              >
                تکمیل اطلاعات و پرداخت
                <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              </Link>
              <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted-foreground">
                <Lock className="size-3.5" /> پرداخت امن از طریق درگاه شاپرک
              </p>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
