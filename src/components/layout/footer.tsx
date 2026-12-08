import Link from "next/link";
import { Clock, MapPin, Phone, ShieldCheck, Mail } from "lucide-react";
import { categories, store } from "@/lib/data";
import { socials } from "./social-links";
import { Newsletter } from "./newsletter";
import { Logo } from "../icons";

const service = [
  { href: "/cart", label: "سبد خرید" },
  { href: "/checkout", label: "تکمیل خرید" },
  { href: "/terms#returns", label: "شرایط مرجوعی کالا" },
  { href: "/terms#shipping", label: "شیوه‌های ارسال" },
  { href: "/terms", label: "قوانین و مقررات" },
];
const company = [
  { href: "/about", label: "درباره دی مد" },
  { href: "/contact", label: "تماس با ما" },
  { href: "/about#licenses", label: "مجوزها" },
  { href: "/shop", label: "فروشگاه" },
];

export function Footer() {
  return (
    <footer className="grain relative mt-20 overflow-hidden border-t border-border bg-ink">
      <div className="pointer-events-none absolute -top-48 right-1/4 size-[36rem] rounded-full bg-primary/10 blur-[140px]" />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        {/* Newsletter */}
        <div className="grid gap-10 border-b border-border py-16 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="mb-4 font-display text-xl text-ember italic">Join the Day Mode club</p>
            <h3 className="text-3xl leading-tight font-black md:text-5xl">
              اولین نفری باش که <br className="hidden md:block" /> کالکشن جدید را می‌بیند.
            </h3>
          </div>
          <Newsletter />
        </div>

        {/* Columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1.3fr]">
          <div>
            <Logo className="text-2xl" />
            <p className="mt-6 max-w-xs text-sm leading-7 text-muted-foreground">
              دی مد، فروشگاه تخصصی پوشاک و استایل بانوان. از سال ۱۳۹۶ لباس‌هایی طراحی می‌کنیم که با تو دیده شوند.
            </p>
            <div className="mt-6 flex gap-3">
              {["نماد اعتماد", "ساماندهی", "اتحادیه"].map((b) => (
                <span
                  key={b}
                  className="grid size-[72px] place-items-center rounded-xl border border-border bg-white/[0.03] p-2 text-center text-[10px] leading-4 text-muted-foreground"
                >
                  <ShieldCheck className="mx-auto size-5 text-ember" strokeWidth={1.4} />
                  {b}
                </span>
              ))}
            </div>
          </div>

          <FooterCol title="فروشگاه">
            {categories.map((c) => (
              <FooterLink key={c.slug} href={`/shop?cat=${c.slug}`}>
                {c.name}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="خدمات مشتریان">
            {service.map((s) => (
              <FooterLink key={s.href} href={s.href}>
                {s.label}
              </FooterLink>
            ))}
          </FooterCol>
          <FooterCol title="دی مد">
            {company.map((s) => (
              <FooterLink key={s.href} href={s.href}>
                {s.label}
              </FooterLink>
            ))}
          </FooterCol>

          <div>
            <p className="mb-6 text-sm font-bold">در تماس باشیم</p>
            <ul className="space-y-4 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-ember" />
                <span className="leading-6">{store.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-ember" />
                <a href={`tel:${store.phone}`} className="ltr transition hover:text-foreground">
                  {store.phoneFa}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="size-4 shrink-0 text-ember" />
                <a href={`mailto:${store.email}`} className="transition hover:text-foreground">
                  {store.email}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="size-4 shrink-0 text-ember" />
                {store.hours}
              </li>
            </ul>
          </div>
        </div>

        {/* Social strip */}
        <div className="grid gap-3 border-t border-border py-8 sm:grid-cols-3">
          {socials
            .filter((s) => s.key !== "whatsapp")
            .map(({ key, label, handle, href, Icon }) => (
              <a
                key={key}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-border px-5 py-4 transition-all duration-500 hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <span className="flex items-center gap-4">
                  <span className="grid size-11 place-items-center rounded-full bg-white/5 transition group-hover:bg-black/15">
                    <Icon className="size-5" />
                  </span>
                  <span>
                    <span className="block text-sm font-bold">{label} دی مد</span>
                    <span className="ltr block text-end text-xs opacity-60">{handle}</span>
                  </span>
                </span>
                <span className="font-display text-xl italic opacity-50 transition-transform duration-500 group-hover:-translate-x-1 group-hover:opacity-100">
                  ↖
                </span>
              </a>
            ))}
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="relative overflow-hidden pb-[3vw] select-none" aria-hidden>
        <p className="ltr text-outline text-center font-display text-[21vw] leading-[0.95] tracking-[-0.04em] italic transition-colors duration-1000 hover:text-primary/90">
          Day Mode
        </p>
      </div>

      <div className="relative border-t border-border">
        <div className="mx-auto flex max-w-[1440px] flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-muted-foreground md:flex-row md:px-8">
          <p>© ۱۴۰۵ دی مد — تمامی حقوق برای فروشگاه دی مد محفوظ است.</p>
          <p className="ltr font-display text-sm italic">Crafted in Tehran with <span className="text-primary not-italic">♥</span></p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-6 text-sm font-bold">{title}</p>
      <ul className="space-y-3.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link href={href} className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground">
        <span className="h-px w-0 bg-ember transition-all duration-500 group-hover:w-4" />
        {children}
      </Link>
    </li>
  );
}
