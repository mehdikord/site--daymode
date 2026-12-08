"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Headset, ShieldCheck, Truck, BadgeCheck } from "lucide-react";
import { faNum } from "@/lib/format";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const features = [
  {
    Icon: Truck,
    title: "ارسال سریع به سراسر ایران",
    en: "Express Delivery",
    text: "گرگان در ۲۴ ساعت و سایر شهرها ۲ تا ۴ روز کاری؛ ارسال رایگان برای خرید بالای ۳ میلیون.",
  },
  {
    Icon: ShieldCheck,
    title: "پرداخت امن و مطمئن",
    en: "Secure Payment",
    text: "درگاه بانکی معتبر شاپرک، خرید اقساطی با اسنپ‌پی و دیجی‌پی و پرداخت در محل در گرگان.",
  },
  {
    Icon: BadgeCheck,
    title: "تضمین اصالت و کیفیت",
    en: "Authentic Quality",
    text: "هر قطعه پیش از ارسال توسط تیم کنترل کیفیت بررسی می‌شود؛ ۷ روز ضمانت بازگشت بی‌قید و شرط.",
  },
  {
    Icon: Headset,
    title: "پشتیبانی و پاسخ‌گویی",
    en: "Personal Support",
    text: "استایلیست‌ها و تیم پشتیبانی ما هر روز از ۹ صبح تا ۱۲ شب در تلفن و شبکه‌های اجتماعی کنار شما هستند.",
  },
];

const stats = [
  { to: 52000, suffix: "+", label: "مشتری راضی" },
  { to: 98, suffix: "٪", label: "رضایت از خرید" },
  { to: 31, suffix: "", label: "استان تحت پوشش" },
  { to: 8, suffix: "", label: "سال تجربه" },
];

export function Features() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".feat", {
          y: 60,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.12,
          scrollTrigger: { trigger: ".feat-grid", start: "top 80%", once: true },
        });
        gsap.from(".feat-line", {
          scaleX: 0,
          duration: 1.6,
          ease: "expo.inOut",
          scrollTrigger: { trigger: ".feat-grid", start: "top 80%", once: true },
        });
      });
      // Persian-digit count up
      gsap.utils.toArray<HTMLElement>("[data-count]").forEach((el) => {
        const to = Number(el.dataset.count);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: to,
          duration: 2.2,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = faNum(Math.round(obj.v));
          },
        });
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative mx-auto max-w-[1440px] px-5 py-28 md:px-8 md:py-36">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:items-end">
        <div>
          <p className="mb-4 flex items-center gap-3 text-xs tracking-[0.3em] text-ember">
            <span className="h-px w-10 bg-ember" /> چرا دی مد؟
          </p>
          <h2 className="text-4xl leading-[1.15] font-black md:text-6xl">
            خرید آسوده،
            <br />
            <span className="text-ember">بی‌دغدغه.</span>
          </h2>
        </div>
        <dl className="grid grid-cols-2 gap-y-8 md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-s border-border ps-5">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-4xl font-black tabular-nums md:text-5xl">
                <span data-count={s.to}>{faNum(s.to)}</span>
                <span className="text-ember">{s.suffix}</span>
              </dd>
              <dd className="mt-2 text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="feat-grid relative mt-20">
        <span className="feat-line absolute inset-x-0 top-0 h-px origin-right bg-border" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon, title, en, text }, i) => (
            <div key={title} className="feat group relative border-border pt-10 pb-6 sm:pe-8 lg:border-e lg:ps-8 lg:first:ps-0 lg:last:border-e-0">
              <span className="absolute top-0 right-0 h-px w-0 bg-ember transition-all duration-700 group-hover:w-full" />
              <div className="flex items-center justify-between">
                <span className="relative grid size-16 place-items-center rounded-2xl border border-border transition-all duration-700 group-hover:rotate-[-8deg] group-hover:border-primary group-hover:bg-primary">
                  <Icon className="size-7 text-ember transition-colors duration-700 group-hover:text-primary-foreground" strokeWidth={1.4} />
                </span>
                <span className="ltr font-display text-4xl text-white/10 italic transition-colors duration-700 group-hover:text-ember/50">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 text-xl font-black">{title}</h3>
              <p className="ltr mt-1 text-end font-display text-sm text-muted-foreground italic">{en}</p>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
