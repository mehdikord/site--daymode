"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Bike,
  Check,
  CreditCard,
  Loader2,
  Lock,
  Package,
  Printer,
  ShieldCheck,
  Store,
  Wallet,
} from "lucide-react";
import { shippingCost, useCart } from "@/lib/cart";
import { store } from "@/lib/data";
import { faNum, toman } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Crumbs } from "../page-hero";
import { Price } from "../product-card";
import { CouponField, Totals } from "../cart/order-summary";

const provinces = [
  "تهران", "البرز", "اصفهان", "فارس", "خراسان رضوی", "آذربایجان شرقی", "آذربایجان غربی", "گیلان", "مازندران", "خوزستان",
  "کرمان", "یزد", "قم", "قزوین", "همدان", "مرکزی", "کرمانشاه", "هرمزگان", "سمنان", "زنجان", "اردبیل", "گلستان",
  "لرستان", "کردستان", "بوشهر", "سیستان و بلوچستان", "چهارمحال و بختیاری", "کهگیلویه و بویراحمد", "ایلام", "خراسان شمالی", "خراسان جنوبی",
];

type Info = { name: string; mobile: string; email: string; province: string; city: string; address: string; postal: string; note: string };
type Ship = "post" | "express" | "pickup";
type Pay = "gateway" | "cod";

const shipOptions: { key: Ship; title: string; desc: string; Icon: typeof Package }[] = [
  { key: "post", title: "پست پیشتاز", desc: "۲ تا ۴ روز کاری — رایگان بالای ۳ میلیون", Icon: Package },
  { key: "express", title: "پیک فوری (گرگان)", desc: "تحویل ظرف ۲۴ ساعت کاری", Icon: Bike },
  { key: "pickup", title: "تحویل حضوری", desc: "از گالری دی مد — پاساژ هیرکان", Icon: Store },
];

const steps = ["اطلاعات خریدار", "شیوه ارسال", "فاکتور و پرداخت"];

export function CheckoutView() {
  const { lines, subtotal, couponDiscount, hydrated, clear, coupon } = useCart();
  const [step, setStep] = useState(0);
  const [info, setInfo] = useState<Info>({ name: "", mobile: "", email: "", province: "گلستان", city: "", address: "", postal: "", note: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof Info, string>>>({});
  const [ship, setShip] = useState<Ship>("post");
  const [pay, setPay] = useState<Pay>("gateway");
  const [agree, setAgree] = useState(false);
  const [paying, setPaying] = useState(false);
  const [done, setDone] = useState<null | { id: string; total: number }>(null);
  const [invoiceNo, setInvoiceNo] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- client-only invoice metadata
    setInvoiceNo(`DM-${Math.floor(100000 + Math.random() * 899999)}`);
    setToday(new Intl.DateTimeFormat("fa-IR", { dateStyle: "long" }).format(new Date()));
  }, []);

  const shipping = shippingCost(subtotal, ship);
  const total = subtotal - couponDiscount + shipping;
  const payMethod: Pay = ship === "express" ? pay : "gateway";

  const validate = () => {
    const e: typeof errors = {};
    if (info.name.trim().length < 3) e.name = "نام و نام خانوادگی را کامل وارد کنید";
    if (!/^09\d{9}$/.test(info.mobile.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))))) e.mobile = "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۱۲۳۴۵۶۷)";
    if (info.email && !/^\S+@\S+\.\S+$/.test(info.email)) e.email = "ایمیل معتبر نیست";
    if (!info.city.trim()) e.city = "شهر را وارد کنید";
    if (info.address.trim().length < 10) e.address = "آدرس را دقیق‌تر وارد کنید";
    if (!/^\d{10}$/.test(info.postal.replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d))))) e.postal = "کد پستی ۱۰ رقمی است";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 0 && !validate()) return;
    setStep((s) => Math.min(s + 1, 2));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const submit = () => {
    if (!agree) return;
    setPaying(true);
    setTimeout(() => {
      setDone({ id: invoiceNo, total });
      clear();
      setPaying(false);
      window.scrollTo({ top: 0 });
    }, 2400);
  };

  if (done) return <Success id={done.id} total={done.total} name={info.name} />;

  if (hydrated && lines.length === 0)
    return (
      <div className="mx-auto max-w-xl px-5 pt-44 text-center">
        <p className="font-display text-5xl text-ember italic">Empty bag.</p>
        <h1 className="mt-4 text-3xl font-black">سبد خرید شما خالی است</h1>
        <p className="mt-3 text-muted-foreground">برای تکمیل خرید ابتدا محصولی به سبد اضافه کنید.</p>
        <Link href="/shop" className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold">
          رفتن به فروشگاه <ArrowLeft className="size-4" />
        </Link>
      </div>
    );

  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-32 md:px-8 md:pt-40">
      <Crumbs items={[{ href: "/", label: "خانه" }, { href: "/cart", label: "سبد خرید" }, { label: "تکمیل خرید" }]} />
      <h1 className="mt-6 text-4xl font-black md:text-6xl">تکمیل خرید</h1>

      {/* Stepper */}
      <ol className="mt-10 grid grid-cols-3 gap-2">
        {steps.map((s, i) => (
          <li key={s}>
            <button
              disabled={i > step}
              onClick={() => i < step && setStep(i)}
              className="group w-full text-start disabled:cursor-default"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-white/10">
                <motion.span
                  className="block h-full origin-right bg-primary"
                  initial={false}
                  animate={{ scaleX: i <= step ? 1 : 0 }}
                  transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                />
              </span>
              <span className="mt-3 flex items-center gap-2 text-xs md:text-sm">
                <span
                  className={cn(
                    "grid size-6 shrink-0 place-items-center rounded-full text-[11px] font-bold transition",
                    i < step ? "bg-primary" : i === step ? "bg-cream text-ink" : "border border-border text-muted-foreground",
                  )}
                >
                  {i < step ? <Check className="size-3.5" /> : faNum(i + 1)}
                </span>
                <span className={i <= step ? "font-bold" : "text-muted-foreground"}>{s}</span>
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 40 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            >
              {step === 0 && (
                <div className="rounded-[28px] border border-border p-6 md:p-10">
                  <h2 className="text-2xl font-black">اطلاعات خریدار و آدرس تحویل</h2>
                  <p className="mt-2 text-sm text-muted-foreground">فیلدهای ستاره‌دار الزامی هستند.</p>
                  <div className="mt-8 grid gap-5 md:grid-cols-2">
                    <Field label="نام و نام خانوادگی *" error={errors.name}>
                      <input value={info.name} onChange={(e) => setInfo({ ...info, name: e.target.value })} autoComplete="name" />
                    </Field>
                    <Field label="شماره موبایل *" error={errors.mobile}>
                      <input value={info.mobile} onChange={(e) => setInfo({ ...info, mobile: e.target.value })} inputMode="tel" autoComplete="tel" placeholder="۰۹۱۲۱۲۳۴۵۶۷" className="ltr text-end" />
                    </Field>
                    <Field label="ایمیل (اختیاری)" error={errors.email}>
                      <input value={info.email} onChange={(e) => setInfo({ ...info, email: e.target.value })} type="email" autoComplete="email" className="ltr text-end" />
                    </Field>
                    <div className="grid grid-cols-2 gap-4">
                      <Field label="استان *">
                        <select value={info.province} onChange={(e) => setInfo({ ...info, province: e.target.value })}>
                          {provinces.map((p) => (
                            <option key={p}>{p}</option>
                          ))}
                        </select>
                      </Field>
                      <Field label="شهر *" error={errors.city}>
                        <input value={info.city} onChange={(e) => setInfo({ ...info, city: e.target.value })} autoComplete="address-level2" />
                      </Field>
                    </div>
                    <Field label="آدرس کامل پستی *" error={errors.address} className="md:col-span-2">
                      <textarea rows={3} value={info.address} onChange={(e) => setInfo({ ...info, address: e.target.value })} autoComplete="street-address" placeholder="خیابان، کوچه، پلاک، واحد" />
                    </Field>
                    <Field label="کد پستی *" error={errors.postal}>
                      <input value={info.postal} onChange={(e) => setInfo({ ...info, postal: e.target.value })} inputMode="numeric" autoComplete="postal-code" className="ltr text-end" placeholder="۱۰ رقم بدون خط تیره" />
                    </Field>
                    <Field label="توضیحات سفارش">
                      <input value={info.note} onChange={(e) => setInfo({ ...info, note: e.target.value })} placeholder="مثلاً: بسته‌بندی کادویی" />
                    </Field>
                  </div>
                </div>
              )}

              {step === 1 && (
                <div className="rounded-[28px] border border-border p-6 md:p-10">
                  <h2 className="text-2xl font-black">شیوه ارسال</h2>
                  <div className="mt-8 grid gap-4" role="radiogroup">
                    {shipOptions.map(({ key, title, desc, Icon }) => {
                      const cost = shippingCost(subtotal, key);
                      const on = ship === key;
                      return (
                        <button
                          key={key}
                          role="radio"
                          aria-checked={on}
                          onClick={() => setShip(key)}
                          className={cn(
                            "flex items-center gap-5 rounded-2xl border p-5 text-start transition-all",
                            on ? "border-primary bg-primary/10" : "border-border hover:border-white/30",
                          )}
                        >
                          <span className={cn("grid size-14 shrink-0 place-items-center rounded-2xl transition", on ? "bg-primary" : "bg-white/5")}>
                            <Icon className="size-6" strokeWidth={1.5} />
                          </span>
                          <span className="flex-1">
                            <span className="block font-bold">{title}</span>
                            <span className="mt-1 block text-sm text-muted-foreground">{desc}</span>
                          </span>
                          <span className="text-sm font-bold">{cost === 0 ? <span className="text-emerald-400">رایگان</span> : <Price value={cost} />}</span>
                          <span className={cn("grid size-6 place-items-center rounded-full border-2 transition", on ? "border-primary" : "border-border")}>
                            {on && <motion.span layoutId="ship-dot" className="size-2.5 rounded-full bg-primary" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  <div className="mt-8 rounded-2xl bg-white/[0.03] p-5 text-sm">
                    <p className="text-muted-foreground">ارسال به:</p>
                    <p className="mt-2 font-bold">{info.name} — <span className="ltr inline-block">{faNum(info.mobile)}</span></p>
                    <p className="mt-1 leading-7 text-muted-foreground">
                      {info.province}، {info.city}، {info.address} — کد پستی {faNum(info.postal)}
                    </p>
                    <button onClick={() => setStep(0)} className="mt-2 text-xs text-ember hover:underline">
                      ویرایش آدرس
                    </button>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-8">
                  {/* Invoice */}
                  <div className="relative overflow-hidden rounded-[28px] bg-cream text-ink">
                    <div className="flex flex-wrap items-start justify-between gap-6 border-b border-ink/10 p-6 md:p-10">
                      <div>
                        <p className="font-display text-4xl italic">
                          Day<span className="text-primary">·</span>Mode
                        </p>
                        <p className="mt-1 text-xs text-ink/60">فاکتور فروش — پیش‌فاکتور سفارش</p>
                      </div>
                      <dl className="grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
                        <dt className="text-ink/60">شماره فاکتور</dt>
                        <dd className="ltr text-end font-bold">{invoiceNo}</dd>
                        <dt className="text-ink/60">تاریخ</dt>
                        <dd className="font-bold">{today}</dd>
                      </dl>
                    </div>
                    <div className="grid gap-6 border-b border-ink/10 p-6 text-sm md:grid-cols-2 md:p-10">
                      <div>
                        <p className="mb-2 text-xs text-ink/50">فروشنده</p>
                        <p className="font-bold">فروشگاه دی مد</p>
                        <p className="mt-1 leading-6 text-ink/70">{store.address}</p>
                      </div>
                      <div>
                        <p className="mb-2 text-xs text-ink/50">خریدار</p>
                        <p className="font-bold">{info.name}</p>
                        <p className="mt-1 leading-6 text-ink/70">
                          {info.province}، {info.city}، {info.address}
                          <br />
                          کد پستی: {faNum(info.postal)} — تلفن: <span className="ltr inline-block">{faNum(info.mobile)}</span>
                        </p>
                      </div>
                    </div>
                    <div className="overflow-x-auto p-6 md:p-10">
                      <table className="w-full min-w-[520px] text-sm">
                        <thead>
                          <tr className="border-b border-ink/15 text-xs text-ink/50">
                            <th className="pb-3 text-start font-normal">#</th>
                            <th className="pb-3 text-start font-normal">شرح کالا</th>
                            <th className="pb-3 text-center font-normal">تعداد</th>
                            <th className="pb-3 text-end font-normal">فی (تومان)</th>
                            <th className="pb-3 text-end font-normal">مبلغ (تومان)</th>
                          </tr>
                        </thead>
                        <tbody>
                          {lines.map((l, i) => (
                            <tr key={l.key} className="border-b border-ink/10">
                              <td className="py-4 text-ink/50">{faNum(i + 1)}</td>
                              <td className="py-4">
                                <p className="font-bold">{l.product.name}</p>
                                <p className="text-xs text-ink/60">
                                  {l.color} / {l.size}
                                </p>
                              </td>
                              <td className="py-4 text-center">{faNum(l.qty)}</td>
                              <td className="py-4 text-end tabular-nums">{toman(l.product.price)}</td>
                              <td className="py-4 text-end font-bold tabular-nums">{toman(l.product.price * l.qty)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      <dl className="ms-auto mt-6 max-w-xs space-y-2 text-sm">
                        <div className="flex justify-between">
                          <dt className="text-ink/60">جمع کل</dt>
                          <dd className="tabular-nums">{toman(subtotal)}</dd>
                        </div>
                        {couponDiscount > 0 && (
                          <div className="flex justify-between text-primary">
                            <dt>تخفیف ({coupon})</dt>
                            <dd className="tabular-nums">− {toman(couponDiscount)}</dd>
                          </div>
                        )}
                        <div className="flex justify-between">
                          <dt className="text-ink/60">ارسال ({shipOptions.find((s) => s.key === ship)?.title})</dt>
                          <dd className="tabular-nums">{shipping ? toman(shipping) : "رایگان"}</dd>
                        </div>
                        <div className="flex justify-between border-t-2 border-ink pt-3 text-base font-black">
                          <dt>مبلغ نهایی</dt>
                          <dd className="tabular-nums">{toman(total)} تومان</dd>
                        </div>
                      </dl>
                    </div>
                    <button
                      onClick={() => window.print()}
                      className="absolute end-6 top-28 hidden items-center gap-1.5 text-xs text-ink/60 hover:text-ink md:flex"
                    >
                      <Printer className="size-3.5" /> چاپ
                    </button>
                    {/* Perforated edge */}
                    <div className="h-4 bg-[radial-gradient(circle_at_8px_16px,var(--background)_6px,transparent_6.5px)] bg-[length:16px_16px] bg-repeat-x" />
                  </div>

                  {/* Payment */}
                  <div className="rounded-[28px] border border-border p-6 md:p-10">
                    <h2 className="text-2xl font-black">روش پرداخت</h2>
                    <div className="mt-6 grid gap-4 md:grid-cols-2" role="radiogroup">
                      {[
                        { key: "gateway" as Pay, t: "پرداخت آنلاین", d: "درگاه امن شاپرک — همه کارت‌های بانکی", Icon: CreditCard },
                        { key: "cod" as Pay, t: "پرداخت در محل", d: "فقط برای ارسال با پیک در گرگان", Icon: Wallet },
                      ].map(({ key, t, d, Icon }) => {
                        const disabled = key === "cod" && ship !== "express";
                        const on = payMethod === key;
                        return (
                          <button
                            key={key}
                            role="radio"
                            aria-checked={on}
                            disabled={disabled}
                            onClick={() => setPay(key)}
                            className={cn(
                              "relative flex items-start gap-4 overflow-hidden rounded-2xl border p-5 text-start transition disabled:opacity-40",
                              on ? "border-primary bg-primary/10" : "border-border hover:border-white/30",
                            )}
                          >
                            <Icon className={cn("size-6 shrink-0", on ? "text-ember" : "text-muted-foreground")} strokeWidth={1.5} />
                            <span>
                              <span className="block font-bold">{t}</span>
                              <span className="mt-1 block text-xs text-muted-foreground">{d}</span>
                            </span>
                          </button>
                        );
                      })}
                    </div>
                    <label className="mt-6 flex cursor-pointer items-start gap-3 text-sm">
                      <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 size-4 accent-[var(--primary)]" />
                      <span className="text-muted-foreground">
                        <Link href="/terms" target="_blank" className="text-ember hover:underline">
                          قوانین و مقررات
                        </Link>{" "}
                        خرید از دی مد و شرایط مرجوعی را مطالعه کرده‌ام و می‌پذیرم.
                      </span>
                    </label>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 flex items-center justify-between gap-4">
            {step > 0 ? (
              <button onClick={() => setStep(step - 1)} className="flex h-14 items-center gap-2 rounded-full border border-border px-6 text-sm font-bold hover:border-white/40">
                <ArrowRight className="size-4" /> مرحله قبل
              </button>
            ) : (
              <Link href="/cart" className="flex h-14 items-center gap-2 rounded-full border border-border px-6 text-sm font-bold hover:border-white/40">
                <ArrowRight className="size-4" /> بازگشت به سبد
              </Link>
            )}
            {step < 2 ? (
              <button onClick={next} className="group flex h-14 items-center gap-3 rounded-full bg-primary px-8 font-bold transition hover:bg-ember">
                ادامه <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={!agree || paying}
                className="relative flex h-14 min-w-56 items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-8 font-bold shadow-[0_16px_50px_-15px_rgba(210,81,27,.9)] transition hover:bg-ember disabled:opacity-50 disabled:shadow-none"
              >
                {paying ? (
                  <>
                    <Loader2 className="size-5 animate-spin" /> در حال اتصال به درگاه…
                  </>
                ) : (
                  <>
                    <Lock className="size-4" /> {payMethod === "gateway" ? "پرداخت" : "ثبت سفارش"} {toman(total)} تومان
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[28px] border border-border bg-card p-7">
            <p className="flex items-center justify-between text-lg font-black">
              سفارش شما <span className="text-sm font-normal text-muted-foreground">{faNum(lines.length)} قلم</span>
            </p>
            <ul className="mt-5 max-h-72 space-y-4 overflow-y-auto pe-1" data-lenis-prevent>
              {lines.map((l) => (
                <li key={l.key} className="flex items-center gap-4">
                  <span className="relative aspect-[3/4] w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                    <Image src={l.product.images[0]} alt="" fill sizes="56px" className="object-cover" />
                    <span className="absolute -end-0 -top-0 grid size-5 place-items-center rounded-bl-lg bg-primary text-[10px] font-bold">{faNum(l.qty)}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{l.product.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {l.color} · {l.size}
                    </span>
                  </span>
                  <Price value={l.product.price * l.qty} className="text-sm" unit={false} />
                </li>
              ))}
            </ul>
            <div className="my-6 border-t border-border" />
            <Totals shipping={step === 0 ? null : shipping} shippingLabel={step > 0 ? shipOptions.find((s) => s.key === ship)?.title : undefined} />
            {step < 2 && (
              <div className="mt-6">
                <CouponField />
              </div>
            )}
          </div>
          <div className="mt-4 flex items-center justify-center gap-6 text-xs text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-4 text-ember" /> پرداخت امن
            </span>
            <span className="flex items-center gap-1.5">
              <Package className="size-4 text-ember" /> بسته‌بندی هدیه
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ label, error, children, className }: { label: string; error?: string; children: React.ReactElement; className?: string }) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-sm">{label}</span>
      <span
        className={cn(
          "block rounded-2xl border bg-white/[0.02] transition focus-within:border-primary focus-within:bg-white/[0.04] [&>*]:w-full [&>*]:bg-transparent [&>*]:px-4 [&>*]:py-3.5 [&>*]:text-base [&>*]:outline-none [&>select]:cursor-pointer [&>select>option]:bg-background [&>textarea]:resize-none",
          error ? "border-destructive/70" : "border-border",
        )}
      >
        {children}
      </span>
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-1.5 block text-xs text-destructive">
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}

function Success({ id, total, name }: { id: string; total: number; name: string }) {
  return (
    <div className="relative mx-auto max-w-3xl overflow-hidden px-5 pt-40 pb-10 text-center">
      {Array.from({ length: 24 }).map((_, i) => (
        <motion.span
          key={i}
          className="absolute top-40 left-1/2 size-2 rounded-full"
          style={{ background: i % 3 ? "var(--primary)" : "var(--foreground)" }}
          initial={{ x: 0, y: 0, opacity: 1 }}
          animate={{ x: Math.cos((i / 24) * Math.PI * 2) * (180 + (i % 4) * 40), y: Math.sin((i / 24) * Math.PI * 2) * (120 + (i % 3) * 40), opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeOut", delay: 0.3 }}
        />
      ))}
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 200, damping: 14 }}
        className="mx-auto grid size-28 place-items-center rounded-full bg-primary shadow-[0_0_0_14px_rgba(210,81,27,.15),0_0_0_28px_rgba(210,81,27,.07)]"
      >
        <Check className="size-12" strokeWidth={2.5} />
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.8 }}>
        <p className="ltr mt-10 font-display text-3xl text-ember italic">Thank you, gorgeous.</p>
        <h1 className="mt-3 text-4xl font-black md:text-5xl">سفارش شما با موفقیت ثبت شد</h1>
        <p className="mt-4 text-muted-foreground">
          {name ? `${name} عزیز، ` : ""}سفارشت در حال آماده‌سازی است و کد رهگیری از طریق پیامک ارسال می‌شود.
        </p>
        <div className="mx-auto mt-10 grid max-w-md grid-cols-2 divide-x divide-x-reverse divide-border rounded-3xl border border-border">
          <div className="p-5">
            <p className="text-xs text-muted-foreground">شماره سفارش</p>
            <p className="ltr mt-1 font-black">{id}</p>
          </div>
          <div className="p-5">
            <p className="text-xs text-muted-foreground">مبلغ پرداختی</p>
            <Price value={total} className="mt-1 block font-black" />
          </div>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Link href="/shop" className="rounded-full bg-primary px-8 py-4 font-bold transition hover:bg-ember">
            ادامه خرید
          </Link>
          <Link href="/" className="rounded-full border border-border px-8 py-4 font-bold transition hover:border-white/40">
            صفحه اصلی
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
