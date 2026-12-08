"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const events = [
  { y: "۱۳۹۶", t: "یک آتلیه‌ی کوچک", d: "دی مد با یک چرخ خیاطی و ۱۲ طرح دست‌دوز در یک واحد کوچک در گرگان متولد شد." },
  { y: "۱۳۹۸", t: "اولین کالکشن فصلی", d: "کالکشن «پاییز نارنجی» با ۴۰ طرح، نام دی مد را میان علاقه‌مندان مد گرگان مطرح کرد." },
  { y: "۱۴۰۰", t: "فروشگاه آنلاین", d: "راه‌اندازی فروشگاه اینترنتی و ارسال به سراسر ایران؛ در سال اول به ۲۸ استان کشور ارسال داشتیم." },
  { y: "۱۴۰۲", t: "کارگاه تولید اختصاصی", d: "افتتاح کارگاه ۴۰۰ متری با ۳۵ همکار متخصص و سیستم کنترل کیفیت سه‌مرحله‌ای." },
  { y: "۱۴۰۵", t: "بیش از ۵۰ هزار مشتری", d: "امروز دی مد با فروشگاه حضوری، تیم استایلیست و ۵۰۰+ طرح فعال، همراه زنان جسور ایران است." },
];

export function Timeline() {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".tl-line",
          { scaleY: 0 },
          { scaleY: 1, ease: "none", scrollTrigger: { trigger: ref.current, start: "top 70%", end: "bottom 60%", scrub: true } },
        );
        gsap.utils.toArray<HTMLElement>(".tl-item").forEach((el) => {
          gsap.from(el, { opacity: 0, y: 60, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 80%", once: true } });
          gsap.from(el.querySelector(".tl-dot"), { scale: 0, duration: 0.6, ease: "back.out(3)", scrollTrigger: { trigger: el, start: "top 70%", once: true } });
        });
      });
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className="relative mt-16">
      <span className="absolute top-0 bottom-0 right-[7px] w-px bg-border md:right-1/2" />
      <span className="tl-line absolute top-0 bottom-0 right-[7px] w-px origin-top bg-ember md:right-1/2" />
      <ol className="space-y-16 md:space-y-24">
        {events.map((e, i) => (
          <li key={e.y} className={`tl-item relative grid ps-10 md:grid-cols-2 md:ps-0 ${i % 2 ? "" : ""}`}>
            <span className="tl-dot absolute top-3 right-0 size-[15px] rounded-full border-4 border-background bg-ember shadow-[0_0_0_1px_var(--ember)] md:right-1/2 md:translate-x-1/2" />
            <div className={i % 2 ? "md:col-start-2 md:ps-16" : "md:pe-16 md:text-end"}>
              <p className="text-6xl font-black text-outline-ember md:text-7xl">{e.y}</p>
              <p className="mt-4 text-2xl font-black">{e.t}</p>
              <p className="mt-3 max-w-md leading-8 text-muted-foreground md:inline-block">{e.d}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
