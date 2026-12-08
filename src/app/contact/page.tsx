import type { Metadata } from "next";
import Image from "next/image";
import { Clock, Mail, MapPin, Navigation, Phone, Smartphone } from "lucide-react";
import { store } from "@/lib/data";
import { PageHero } from "@/components/page-hero";
import { Reveal } from "@/components/reveal";
import { socials } from "@/components/layout/social-links";
import { ContactForm } from "@/components/contact-form";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "راه‌های ارتباط با فروشگاه دی مد: تلفن، آدرس، ایمیل و شبکه‌های اجتماعی.",
};

const cards = [
  { Icon: Phone, t: "تلفن فروشگاه", v: store.phoneFa, href: `tel:${store.phone}`, s: "پاسخ‌گویی ۱۰ تا ۲۱", ltr: true },
  { Icon: Smartphone, t: "موبایل و واتس‌اپ", v: store.mobileFa, href: store.socials.whatsapp, s: "مشاوره خرید و سایز", ltr: true },
  { Icon: Mail, t: "ایمیل", v: store.email, href: `mailto:${store.email}`, s: "پاسخ در کمتر از ۲۴ ساعت", ltr: true },
  { Icon: Clock, t: "ساعات کاری", v: "۱۰ صبح تا ۹ شب", href: undefined, s: "شنبه تا پنجشنبه", ltr: false },
];

const faqs = [
  ["سفارشم چه زمانی به دستم می‌رسد؟", "سفارش‌های گرگان با پیک ظرف ۲۴ ساعت کاری و سایر شهرها با پست پیشتاز ظرف ۲ تا ۴ روز کاری تحویل داده می‌شوند."],
  ["آیا امکان تعویض سایز وجود دارد؟", "بله. تا ۷ روز پس از تحویل، در صورتی که کالا پوشیده نشده و برچسب آن سالم باشد، تعویض سایز رایگان انجام می‌شود."],
  ["آیا می‌توانم حضوری خرید کنم؟", "بله، گالری دی مد در گرگان، پاساژ هیرکان، طبقه همکف، واحد ۱۰۷ همه‌روزه به‌جز جمعه‌ها پذیرای شماست."],
  ["چطور سفارشم را پیگیری کنم؟", "پس از ارسال، کد رهگیری از طریق پیامک برای شما ارسال می‌شود. همچنین می‌توانید با پشتیبانی تماس بگیرید."],
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="تماس با ما"
        en="Let's talk style"
        image="/img/editorial-red.webp"
        text="سؤالی درباره‌ی سایز، سفارش یا استایل داری؟ تیم دی مد هر روز آماده‌ی شنیدن صدای توست."
        crumbs={[{ href: "/", label: "خانه" }, { label: "تماس با ما" }]}
      />

      <section className="mx-auto max-w-[1440px] px-5 py-20 md:px-8">
        <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {cards.map(({ Icon, t, v, href, s, ltr }) => {
            const Inner = (
              <>
                <span className="grid size-14 place-items-center rounded-2xl bg-primary/10 text-ember transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon className="size-6" strokeWidth={1.5} />
                </span>
                <p className="mt-8 text-sm text-muted-foreground">{t}</p>
                <p className={`mt-2 text-xl font-black ${ltr ? "ltr text-end" : ""}`}>{v}</p>
                <p className="mt-2 text-xs text-muted-foreground">{s}</p>
              </>
            );
            return href ? (
              <a key={t} data-reveal href={href} className="group rounded-3xl border border-border bg-card/60 p-7 transition-colors duration-500 hover:border-primary">
                {Inner}
              </a>
            ) : (
              <div key={t} data-reveal className="group rounded-3xl border border-border bg-card/60 p-7">
                {Inner}
              </div>
            );
          })}
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          {/* Map card */}
          <div className="grain relative isolate min-h-[520px] overflow-hidden rounded-[32px] border border-border">
            <Image src="/img/rack-white.webp" alt="" fill sizes="50vw" className="-z-20 object-cover opacity-40 grayscale" />
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(243,232,220,.06)_1px,transparent_1px),linear-gradient(90deg,rgba(243,232,220,.06)_1px,transparent_1px)] bg-[size:48px_48px]" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
            <div className="absolute top-[38%] left-1/2 -translate-1/2">
              <span className="absolute inset-0 -m-6 animate-ping rounded-full bg-primary/30 [animation-duration:2s]" />
              <span className="absolute inset-0 -m-12 animate-ping rounded-full bg-primary/15 [animation-delay:.5s] [animation-duration:2.6s]" />
              <span className="relative grid size-16 place-items-center rounded-full bg-primary shadow-[0_0_60px_rgba(210,81,27,.8)]">
                <MapPin className="size-7" />
              </span>
            </div>
            <div className="absolute inset-x-6 bottom-6 rounded-3xl border border-white/10 bg-black/50 p-6 backdrop-blur-xl md:inset-x-8 md:bottom-8">
              <p className="ltr text-end font-display text-lg text-ember italic">Day Mode Flagship</p>
              <p className="mt-1 text-xl font-black">فروشگاه حضوری دی مد</p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">{store.address}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <a href={store.mapUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-bold transition hover:bg-ember">
                  <Navigation className="size-4" /> مسیریابی با گوگل مپ
                </a>
                <a href={store.neshanUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-bold transition hover:border-cream">
                  مسیریابی با نشان
                </a>
              </div>
            </div>
          </div>

          <ContactForm />
        </div>

        {/* Socials */}
        <div className="mt-24">
          <p className="mb-8 text-3xl font-black md:text-4xl">
            در شبکه‌های اجتماعی <span className="text-ember">همراه ما باش</span>
          </p>
          <Reveal className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {socials.map(({ key, label, handle, href, Icon }) => (
              <a
                key={key}
                data-reveal
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative overflow-hidden rounded-3xl border border-border p-7 transition-colors duration-500 hover:border-primary"
              >
                <span className="absolute inset-0 translate-y-full bg-primary transition-transform duration-700 ease-[cubic-bezier(.7,0,.2,1)] group-hover:translate-y-0" />
                <span className="relative flex items-center justify-between">
                  <Icon className="size-8" />
                  <span className="font-display text-2xl italic opacity-40 transition group-hover:opacity-100">↖</span>
                </span>
                <span className="relative mt-10 block text-xl font-black">{label}</span>
                <span className="ltr relative mt-1 block text-end text-sm opacity-60">{handle}</span>
              </a>
            ))}
          </Reveal>
        </div>

        {/* FAQ */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[1fr_1.6fr]">
          <div>
            <p className="ltr text-end font-display text-2xl text-ember italic lg:text-start">FAQ</p>
            <h2 className="mt-2 text-4xl font-black">سؤالات پرتکرار</h2>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">پاسخ سؤالت را پیدا نکردی؟ از طریق فرم یا تلفن با ما در تماس باش.</p>
          </div>
          <Accordion className="divide-y divide-border rounded-3xl border border-border px-6">
            {faqs.map(([q, a]) => (
              <AccordionItem key={q} value={q} className="border-0">
                <AccordionTrigger className="py-6 text-start text-base font-bold hover:no-underline">{q}</AccordionTrigger>
                <AccordionContent className="pb-6 leading-8 text-muted-foreground">{a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
