"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Tag, X } from "lucide-react";
import { toast } from "sonner";
import { useCart } from "@/lib/cart";
import { Price } from "../product-card";

export function CouponField() {
  const { coupon, applyCoupon, removeCoupon } = useCart();
  const [code, setCode] = useState("");
  if (coupon)
    return (
      <div className="flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm">
        <span className="flex items-center gap-2 text-emerald-400">
          <Check className="size-4" /> کد <b className="ltr">{coupon}</b> اعمال شد
        </span>
        <button onClick={removeCoupon} aria-label="حذف کد" className="text-muted-foreground hover:text-foreground">
          <X className="size-4" />
        </button>
      </div>
    );
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (applyCoupon(code)) toast.success("کد تخفیف اعمال شد");
        else toast.error("کد تخفیف معتبر نیست", { description: "کد آزمایشی: DAYMODE10" });
      }}
      className="flex items-center gap-2 rounded-2xl border border-border p-1.5 focus-within:border-primary"
    >
      <Tag className="ms-3 size-4 shrink-0 text-muted-foreground" />
      <input
        value={code}
        onChange={(e) => setCode(e.target.value)}
        placeholder="کد تخفیف"
        aria-label="کد تخفیف"
        className="h-10 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/60"
      />
      <button className="h-10 rounded-xl bg-white/10 px-4 text-sm font-bold transition hover:bg-primary">اعمال</button>
    </form>
  );
}

export function Totals({ shipping, shippingLabel }: { shipping: number | null; shippingLabel?: string }) {
  const { subtotal, savings, couponDiscount } = useCart();
  const total = subtotal - couponDiscount + (shipping ?? 0);
  const rows = [
    { l: "جمع اقلام", v: subtotal + savings },
    ...(savings ? [{ l: "تخفیف محصولات", v: -savings, accent: true }] : []),
    ...(couponDiscount ? [{ l: "کد تخفیف", v: -couponDiscount, accent: true }] : []),
  ];
  return (
    <dl className="space-y-3 text-sm">
      {rows.map((r) => (
        <div key={r.l} className="flex justify-between">
          <dt className="text-muted-foreground">{r.l}</dt>
          <dd className={r.accent ? "text-ember" : ""}>
            {r.v < 0 && "− "}
            <Price value={Math.abs(r.v)} />
          </dd>
        </div>
      ))}
      <div className="flex justify-between">
        <dt className="text-muted-foreground">هزینه ارسال {shippingLabel && <span className="text-xs">({shippingLabel})</span>}</dt>
        <dd>{shipping === null ? <span className="text-muted-foreground">در مرحله بعد</span> : shipping === 0 ? <span className="text-emerald-400">رایگان</span> : <Price value={shipping} />}</dd>
      </div>
      <div className="flex items-baseline justify-between border-t border-dashed border-border pt-4">
        <dt className="font-bold">مبلغ قابل پرداخت</dt>
        <dd>
          <AnimatePresence mode="popLayout">
            <motion.span key={total} initial={{ y: 12, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block">
              <Price value={total} className="text-2xl font-black" />
            </motion.span>
          </AnimatePresence>
        </dd>
      </div>
    </dl>
  );
}
