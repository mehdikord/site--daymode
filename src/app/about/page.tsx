import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Award, FileCheck2, Gem, HeartHandshake, Leaf, ShieldCheck, Scissors, Store } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { ImageReveal, Reveal } from "@/components/reveal";
import { Timeline } from "@/components/about/timeline";
import { VelocityStrip } from "@/components/home/velocity-strip";

export const metadata: Metadata = {
  title: "درباره ما",
  description: "داستان دی مد، تاریخچه، ارزش‌ها و مجوزهای فروشگاه تخصصی مد و پوشاک بانوان.",
};

const values = [
  { Icon: Scissors, t: "دوخت دقیق", d: "هر قطعه حداقل از سه مرحله کنترل کیفیت عبور می‌کند؛ از برش تا اتوی نهایی." },
  { Icon: Gem, t: "متریال ممتاز", d: "پارچه‌ها از بهترین تأمین‌کنندگان داخلی و خارجی، با تست ثبات رنگ و شستشو." },
  { Icon: Leaf, t: "تولید مسئولانه", d: "تیراژ محدود، کاهش ضایعات و حمایت از هنرمندان و خیاطان ایرانی." },
  { Icon: HeartHandshake, t: "همراهی واقعی", d: "استایلیست‌های ما قبل و بعد از خرید، کنار تو هستند؛ نه فقط یک فروش." },
];

const licenses = [
  { Icon: ShieldCheck, t: "نماد اعتماد الکترونیکی", n: "کد رهگیری ۱۴۰۰۸۸۲۳۱", d: "صادره از مرکز توسعه تجارت الکترونیکی — دو ستاره" },
  { Icon: FileCheck2, t: "مجوز ساماندهی", n: "شناسه ۷۷۲۱۹۴۵", d: "ثبت‌شده در سامانه ساماندهی پایگاه‌های اینترنتی" },
  { Icon: Store, t: "پروانه کسب", n: "شماره ۱۲۰۰۵۶۳۴", d: "اتحادیه صنف فروشندگان پوشاک گرگان" },
  { Icon: Award, t: "برند ثبت‌شده", n: "شماره ثبت ۳۹۸۴۵۵", d: "علامت تجاری «دی مد — Day Mode» در اداره مالکیت صنعتی" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="درباره دی مد"
        en="Our Story"
        image="/img/rack-neutral.webp"
        text="از یک واحد کوچک در پاساژ هیرکان گرگان تا گالری‌ای که هزاران زن ایرانی از آن خرید می‌کنند."
        crumbs={[{ href: "/", label: "خانه" }, { label: "درباره ما" }]}
      />

      {/* Manifesto */}
      <section className="mx-auto max-w-[1440px] px-5 py-28 md:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          <Reveal>
            <p data-reveal className="mb-4 flex items-center gap-3 text-xs tracking-[0.3em] text-ember">
              <span className="h-px w-10 bg-ember" /> مانیفست ما
            </p>
            <h2 data-reveal className="text-4xl leading-[1.3] font-black md:text-5xl">
              ما لباس نمی‌فروشیم؛ <span className="text-ember">اعتمادبه‌نفس</span> می‌دوزیم.
            </h2>
            <p data-reveal className="mt-8 leading-9 text-muted-foreground">
              دی مد یک گالری و بورس پوشاک زنانه در پاساژ هیرکان گرگان است. هودی، دورس، تیشرت و کراپ، بافت، کاپشن، جاگر و لگ را با
              پارچه‌های خوب (بیشتر دورس پنبه و نخ اکریلیک ترک)، فرم‌های فری‌سایز و قیمت منصفانه انتخاب می‌کنیم و حضوری و آنلاین به
              سراسر ایران می‌فرستیم؛ با امکان خرید اقساطی.
            </p>
            <p data-reveal className="mt-5 leading-9 text-muted-foreground">
              امروز، بیش از ۳۵ طراح، خیاط و استایلیست در دی مد کنار هم کار می‌کنند تا هر بسته‌ای که به دستت می‌رسد، تجربه‌ای فراموش‌نشدنی باشد.
            </p>
            <div data-reveal className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-8">
              {[
                ["۸", "سال تجربه"],
                ["۵۲هزار", "مشتری"],
                ["۵۰۰+", "طرح فعال"],
              ].map(([n, l]) => (
                <div key={l}>
                  <p className="text-3xl font-black md:text-4xl">{n}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{l}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="relative grid grid-cols-[1.2fr_1fr] gap-4">
            <ImageReveal className="relative aspect-[3/4] rounded-[28px]">
              <Image src="/img/p/mango-hoodie-1.webp" alt="کالکشن دی مد" fill sizes="30vw" className="object-cover" />
            </ImageReveal>
            <div className="mt-24 space-y-4">
              <ImageReveal className="relative aspect-square rounded-[28px]">
                <Image src="/img/flatlay-denim.webp" alt="" fill sizes="20vw" className="object-cover" />
              </ImageReveal>
              <div className="rounded-[28px] bg-primary p-6">
                <p className="font-display text-3xl italic">Since 2017</p>
                <p className="mt-2 text-sm text-primary-foreground/80">انتخاب‌شده با وسواس در گرگان</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <VelocityStrip texts={["Crafted in Tehran", "Day Mode Atelier"]} />

      {/* History */}
      <section className="mx-auto max-w-[1200px] px-5 py-28 md:px-8">
        <div className="text-center">
          <p className="ltr font-display text-2xl text-ember italic">Our journey</p>
          <h2 className="mt-2 text-4xl font-black md:text-6xl">تاریخچه‌ی دی مد</h2>
        </div>
        <Timeline />
      </section>

      {/* Values */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8">
        <h2 className="text-4xl font-black md:text-5xl">
          ارزش‌هایی که <span className="text-ember">به آن‌ها پایبندیم</span>
        </h2>
        <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {values.map(({ Icon, t, d }, i) => (
            <div key={t} data-reveal className="group relative overflow-hidden rounded-3xl border border-border bg-card/60 p-8 transition-colors duration-500 hover:border-primary">
              <span className="ltr absolute top-6 left-6 font-display text-5xl text-white/5 italic">0{i + 1}</span>
              <Icon className="size-9 text-ember transition-transform duration-700 group-hover:-rotate-12" strokeWidth={1.3} />
              <p className="mt-10 text-xl font-black">{t}</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{d}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Licenses */}
      <section id="licenses" className="mx-auto max-w-[1440px] scroll-mt-28 px-5 py-20 md:px-8">
        <div className="grain relative overflow-hidden rounded-[36px] border border-border bg-ink p-8 md:p-14">
          <div className="pointer-events-none absolute -top-40 -left-40 size-[30rem] rounded-full bg-primary/20 blur-[120px]" />
          <div className="relative grid gap-12 lg:grid-cols-[1fr_1.8fr]">
            <div>
              <p className="ltr font-display text-2xl text-ember italic">Licenses &amp; Trust</p>
              <h2 className="mt-2 text-4xl font-black">مجوزها و افتخارات</h2>
              <p className="mt-5 leading-8 text-muted-foreground">
                دی مد یک کسب‌وکار رسمی و دارای تمامی مجوزهای لازم برای فعالیت در حوزه‌ی تجارت الکترونیک و صنف پوشاک است. خرید شما با خیال راحت.
              </p>
            </div>
            <Reveal className="grid gap-4 sm:grid-cols-2" stagger={0.1}>
              {licenses.map(({ Icon, t, n, d }) => (
                <div key={t} data-reveal className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur">
                  <div className="flex items-start justify-between">
                    <span className="grid size-14 place-items-center rounded-2xl border border-primary/40 bg-primary/10">
                      <Icon className="size-6 text-ember" strokeWidth={1.5} />
                    </span>
                    <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-[11px] text-emerald-400">معتبر</span>
                  </div>
                  <p className="mt-6 text-lg font-black">{t}</p>
                  <p className="mt-1 text-sm text-ember">{n}</p>
                  <p className="mt-3 text-xs leading-6 text-muted-foreground">{d}</p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-5 pt-16 md:px-8">
        <div className="relative overflow-hidden rounded-[36px]">
          <Image src="/img/p/heritage-knit-1.webp" alt="" fill sizes="100vw" className="object-cover object-top" />
          <div className="absolute inset-0 bg-gradient-to-l from-black/90 via-black/60 to-transparent" />
          <div className="relative max-w-lg px-8 py-20 md:px-14 md:py-28">
            <h2 className="text-4xl leading-tight font-black md:text-5xl">بخشی از داستان دی مد باش.</h2>
            <p className="mt-4 text-cream/80">کالکشن جدید را ببین و استایل خودت را بساز.</p>
            <Link href="/shop" className="group mt-8 inline-flex items-center gap-3 rounded-full bg-primary px-7 py-4 font-bold transition hover:bg-ember">
              مشاهده محصولات <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
