"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2, Truck, X } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "../ui/sheet";
import { SHIPPING_FREE_FROM, useCart } from "@/lib/cart";
import { products } from "@/lib/data";
import { faNum, toman } from "@/lib/format";
import { Price } from "../product-card";

export function QtyControl({ qty, onChange, small }: { qty: number; onChange: (n: number) => void; small?: boolean }) {
  return (
    <div className={`inline-flex items-center rounded-full border border-border ${small ? "h-9" : "h-12"}`}>
      <button onClick={() => onChange(qty + 1)} className="grid h-full w-9 place-items-center rounded-full transition hover:text-ember" aria-label="افزایش تعداد">
        <Plus className="size-3.5" />
      </button>
      <span className="w-6 text-center text-sm font-bold tabular-nums">{faNum(qty)}</span>
      <button onClick={() => onChange(qty - 1)} className="grid h-full w-9 place-items-center rounded-full transition hover:text-ember" aria-label="کاهش تعداد">
        <Minus className="size-3.5" />
      </button>
    </div>
  );
}

export function FreeShippingBar({ subtotal }: { subtotal: number }) {
  const pct = Math.min(100, (subtotal / SHIPPING_FREE_FROM) * 100);
  const left = SHIPPING_FREE_FROM - subtotal;
  return (
    <div className="rounded-2xl border border-border bg-white/[0.02] p-4">
      <p className="flex items-center gap-2 text-sm">
        <Truck className="size-4 text-ember" />
        {left > 0 ? (
          <span>
            فقط <b className="text-ember">{toman(left)} تومان</b> تا ارسال رایگان
          </span>
        ) : (
          <span className="font-bold text-ember">ارسال این سفارش رایگان است ✦</span>
        )}
      </p>
      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full rounded-full bg-gradient-to-l from-ember to-primary"
          initial={false}
          animate={{ width: `${pct}%` }}
          transition={{ type: "spring", stiffness: 120, damping: 20 }}
        />
      </div>
    </div>
  );
}

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, savings, count, setQty, remove, add } = useCart();
  const suggestions = products.filter((p) => p.isBest && !lines.some((l) => l.slug === p.slug)).slice(0, 4);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="left"
        showCloseButton={false}
        className="w-full gap-0 border-border bg-background p-0 sm:max-w-[440px]"
        data-lenis-prevent
      >
        <div className="flex items-center justify-between border-b border-border px-6 py-5">
          <SheetTitle className="flex items-baseline gap-3 text-xl font-black">
            سبد خرید
            <span className="font-display text-base font-normal text-muted-foreground italic">
              {faNum(count)} کالا
            </span>
          </SheetTitle>
          <button
            onClick={() => setOpen(false)}
            className="group grid size-10 place-items-center rounded-full border border-border transition hover:border-primary hover:bg-primary"
            aria-label="بستن سبد خرید"
          >
            <X className="size-4 transition-transform duration-500 group-hover:rotate-90" />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <div className="relative mb-8 grid size-28 place-items-center rounded-full border border-dashed border-primary/40">
              <ShoppingBag className="size-10 text-ember" strokeWidth={1.3} />
              <span className="absolute inset-0 animate-ping rounded-full border border-primary/20 [animation-duration:2.5s]" />
            </div>
            <p className="text-2xl font-black">سبد شما خالی است</p>
            <p className="mt-2 text-sm text-muted-foreground">استایل بعدی‌ات فقط یک کلیک فاصله دارد.</p>
            <Link
              href="/shop"
              onClick={() => setOpen(false)}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition hover:bg-ember"
            >
              شروع خرید <ArrowLeft className="size-4" />
            </Link>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <FreeShippingBar subtotal={subtotal} />
              <ul className="mt-5 space-y-1">
                <AnimatePresence initial={false}>
                  {lines.map((l) => (
                    <motion.li
                      key={l.key}
                      layout
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -60, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="flex gap-4 border-b border-border/60 py-4"
                    >
                      <Link
                        href={`/product/${l.slug}`}
                        onClick={() => setOpen(false)}
                        className="relative aspect-[3/4] w-24 shrink-0 overflow-hidden rounded-xl bg-muted"
                      >
                        <Image src={l.product.images[0]} alt={l.product.name} fill sizes="96px" className="object-cover" />
                      </Link>
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <p className="truncate font-bold">{l.product.name}</p>
                          <button
                            onClick={() => remove(l.key)}
                            className="text-muted-foreground transition hover:text-destructive"
                            aria-label="حذف"
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          رنگ: {l.color} · سایز: <span className="ltr inline-block">{l.size}</span>
                        </p>
                        <div className="mt-auto flex items-end justify-between pt-3">
                          <QtyControl small qty={l.qty} onChange={(n) => setQty(l.key, n)} />
                          <Price value={l.product.price * l.qty} className="text-sm font-bold" />
                        </div>
                      </div>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>

              {suggestions.length > 0 && (
                <div className="mt-8">
                  <p className="mb-4 text-sm font-bold">شاید این‌ها را هم دوست داشته باشی</p>
                  <div className="no-scrollbar -mx-6 flex gap-3 overflow-x-auto px-6">
                    {suggestions.map((p) => (
                      <div key={p.slug} className="w-32 shrink-0">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-muted">
                          <Image src={p.images[0]} alt={p.name} fill sizes="128px" className="object-cover" />
                          <button
                            onClick={() => add(p.slug, p.colors[0].name, p.sizes[Math.min(1, p.sizes.length - 1)])}
                            className="absolute bottom-2 end-2 grid size-8 place-items-center rounded-full bg-cream text-ink transition hover:bg-primary hover:text-primary-foreground"
                            aria-label={`افزودن ${p.name}`}
                          >
                            <Plus className="size-4" />
                          </button>
                        </div>
                        <p className="mt-2 truncate text-xs font-bold">{p.name}</p>
                        <Price value={p.price} className="text-xs text-muted-foreground" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-3 border-t border-border bg-card/60 px-6 py-5">
              {savings > 0 && (
                <div className="flex justify-between text-sm text-ember">
                  <span>سود شما از این خرید</span>
                  <Price value={savings} />
                </div>
              )}
              <div className="flex items-baseline justify-between">
                <span className="text-muted-foreground">جمع کل</span>
                <Price value={subtotal} className="text-2xl font-black" />
              </div>
              <div className="grid grid-cols-[1fr_1.4fr] gap-3 pt-1">
                <Link
                  href="/cart"
                  onClick={() => setOpen(false)}
                  className="grid h-13 place-items-center rounded-full border border-border text-sm font-bold transition hover:border-foreground"
                >
                  مشاهده سبد
                </Link>
                <Link
                  href="/checkout"
                  onClick={() => setOpen(false)}
                  className="group flex h-13 items-center justify-center gap-2 rounded-full bg-primary text-sm font-bold text-primary-foreground transition hover:bg-ember"
                >
                  ادامه و پرداخت
                  <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
                </Link>
              </div>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
