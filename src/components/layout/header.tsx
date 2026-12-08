"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ChevronDown, Heart, Menu, Search, ShoppingBag, X } from "lucide-react";
import { categories, store } from "@/lib/data";
import { useCart } from "@/lib/cart";
import { faNum } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Logo } from "../icons";
import { SearchOverlay } from "./search-overlay";
import { Sheet, SheetContent, SheetTitle } from "../ui/sheet";
import { SocialLinks } from "./social-links";
import { Marquee } from "../marquee";

const nav = [
  { href: "/", label: "خانه" },
  { href: "/shop", label: "فروشگاه", mega: true },
  { href: "/shop?sort=new", label: "تازه‌ها" },
  { href: "/about", label: "درباره ما" },
  { href: "/contact", label: "تماس با ما" },
];

const announcements = [
  "ارسال رایگان برای خریدهای بالای ۳ میلیون تومان",
  "خرید اقساطی با اسنپ‌پی و دیجی‌پی",
  "ضمانت ۷ روزه‌ی بازگشت کالا",
  "کالکشن پاییز و زمستان ۱۴۰۵ رسید",
  "پرداخت امن با تمامی کارت‌های عضو شتاب",
];

export function Header() {
  const pathname = usePathname();
  const { count, setOpen, wishlist, hydrated } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mega, setMega] = useState(false);
  const [search, setSearch] = useState(false);
  const [mobile, setMobile] = useState(false);
  const lastY = useRef(0);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setHidden(y > 400 && y > lastY.current + 4);
      if (y < lastY.current - 4) setHidden(false);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close menus on navigation
    setMega(false);
    setMobile(false);
  }, [pathname]);

  const openMega = () => {
    clearTimeout(closeTimer.current);
    setMega(true);
  };
  const closeMega = () => {
    closeTimer.current = setTimeout(() => setMega(false), 140);
  };
  const closeSearch = useCallback(() => setSearch(false), []);

  // The home hero is an ivory studio: until the page scrolls, the bar switches to dark ink.
  const ivory = pathname === "/" && !scrolled && !mega;

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href.split("?")[0]));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-[cubic-bezier(.2,.7,.1,1)]",
          hidden && !mega && "-translate-y-full",
        )}
      >
        {/* Announcement */}
        <div
          className={cn(
            "overflow-hidden bg-primary text-primary-foreground transition-[height] duration-500",
            scrolled ? "h-0" : "h-9",
          )}
        >
          <Marquee duration={38} className="h-9 text-xs font-medium">
            {[...announcements, ...announcements].map((a, i) => (
              <span key={i} className="flex items-center gap-12 whitespace-nowrap">
                {a}
                <span className="font-display text-base italic opacity-70">✦</span>
              </span>
            ))}
          </Marquee>
        </div>

        <div
          className={cn(
            "relative border-b transition-colors duration-500",
            scrolled || mega
              ? "border-border bg-background/80 backdrop-blur-xl"
              : ivory
                ? "tone-ivory border-transparent"
                : "border-transparent bg-gradient-to-b from-black/50 to-transparent",
          )}
          onMouseLeave={closeMega}
        >
          <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-6 px-5 md:px-8">
            <div className="flex items-center gap-3 lg:hidden">
              <button
                onClick={() => setMobile(true)}
                className="grid size-11 place-items-center rounded-full border border-border"
                aria-label="منو"
              >
                <Menu className="size-5" />
              </button>
            </div>

            <Link href="/" aria-label="دی مد - صفحه اصلی" className="text-[22px] transition-opacity hover:opacity-80 lg:text-2xl">
              <Logo />
            </Link>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="منوی اصلی">
              {nav.map((n) =>
                n.mega ? (
                  <div key={n.href} onMouseEnter={openMega} className="relative">
                    <Link
                      href={n.href}
                      aria-expanded={mega}
                      onFocus={openMega}
                      className={cn(
                        "relative flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors hover:text-ember",
                        (isActive(n.href) || mega) && "text-ember",
                      )}
                    >
                      {n.label}
                      <ChevronDown className={cn("size-4 transition-transform duration-300", mega && "rotate-180")} />
                    </Link>
                  </div>
                ) : (
                  <Link
                    key={n.href}
                    href={n.href}
                    onMouseEnter={closeMega}
                    className={cn(
                      "group relative rounded-full px-5 py-2.5 text-[15px] font-medium transition-colors hover:text-ember",
                      isActive(n.href) && n.href !== "/shop?sort=new" && "text-ember",
                    )}
                  >
                    {n.label}
                    <span className="absolute inset-x-5 bottom-1 h-px origin-right scale-x-0 bg-ember transition-transform duration-500 group-hover:scale-x-100" />
                  </Link>
                ),
              )}
            </nav>

            <div className="flex items-center gap-1.5 md:gap-2">
              <button
                onClick={() => setSearch(true)}
                className="group hidden h-11 items-center gap-3 rounded-full border border-border bg-white/[0.03] ps-4 pe-1.5 text-sm text-muted-foreground transition hover:border-primary/60 md:flex"
              >
                <span>جستجو در دی مد…</span>
                <span className="grid size-8 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 group-hover:rotate-[20deg]">
                  <Search className="size-4" />
                </span>
              </button>
              <button
                onClick={() => setSearch(true)}
                className="grid size-11 place-items-center rounded-full transition hover:bg-white/5 md:hidden"
                aria-label="جستجو"
              >
                <Search className="size-5" />
              </button>
              <Link
                href="/shop"
                className="relative hidden size-11 place-items-center rounded-full transition hover:bg-white/5 sm:grid"
                aria-label="علاقه‌مندی‌ها"
              >
                <Heart className="size-5" />
                {hydrated && wishlist.length > 0 && (
                  <span className="absolute end-1.5 top-1.5 size-2 rounded-full bg-primary" />
                )}
              </Link>
              <button
                onClick={() => setOpen(true)}
                className="relative grid size-11 place-items-center rounded-full bg-cream text-ink transition hover:bg-primary hover:text-primary-foreground"
                aria-label={`سبد خرید، ${count} کالا`}
              >
                <ShoppingBag className="size-5" />
                <AnimatePresence>
                  {hydrated && count > 0 && (
                    <motion.span
                      key={count}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      transition={{ type: "spring", stiffness: 500, damping: 18 }}
                      className="absolute -end-1 -top-1 grid min-w-5 place-items-center rounded-full bg-primary px-1 text-[11px] leading-5 font-bold text-primary-foreground ring-2 ring-background"
                    >
                      {faNum(count)}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>

          {/* Mega menu */}
          <AnimatePresence>
            {mega && (
              <motion.div
                onMouseEnter={openMega}
                initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
                transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1] }}
                className="absolute inset-x-0 top-full hidden border-b border-border bg-background lg:block"
              >
                <div className="mx-auto grid max-w-[1440px] grid-cols-[1.5fr_1fr] gap-10 px-8 py-10">
                  <div className="grid grid-cols-3 gap-x-8 gap-y-8">
                    {categories.map((c, i) => (
                      <motion.div
                        key={c.slug}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 + i * 0.04, duration: 0.5 }}
                      >
                        <Link href={`/shop?cat=${c.slug}`} className="group mb-3 flex items-center gap-3">
                          <span className="relative size-12 overflow-hidden rounded-full ring-1 ring-border">
                            <Image src={c.image} alt="" fill sizes="48px" className="object-cover transition duration-700 group-hover:scale-125" />
                          </span>
                          <span>
                            <span className="block font-bold transition-colors group-hover:text-ember">{c.name}</span>
                            <span className="font-display text-sm text-muted-foreground italic">{c.en}</span>
                          </span>
                        </Link>
                        <ul className="space-y-2 ps-[60px]">
                          {c.sub.map((s) => (
                            <li key={s}>
                              <Link
                                href={`/shop?cat=${c.slug}`}
                                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                              >
                                {s}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    {[
                      { t: "کالکشن جدید", e: "New In", img: "/img/p/wild-half-zip-1.webp", href: "/shop?sort=new" },
                      { t: "تخفیف‌های ویژه", e: "Hot Deals", img: "/img/p/autumn-jogger-1.webp", href: "/shop?deal=1" },
                    ].map((f, i) => (
                      <motion.div
                        key={f.t}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 + i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <Link href={f.href} className="group relative block aspect-[3/4] overflow-hidden rounded-2xl">
                          <Image src={f.img} alt={f.t} fill sizes="20vw" className="object-cover transition duration-[1.2s] group-hover:scale-110" />
                          <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
                          <span className="absolute inset-x-5 bottom-5">
                            <span className="block font-display text-3xl italic">{f.e}</span>
                            <span className="mt-1 flex items-center justify-between text-sm font-bold">
                              {f.t}
                              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1.5" />
                            </span>
                          </span>
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <SearchOverlay open={search} onClose={closeSearch} />

      {/* Mobile menu */}
      <Sheet open={mobile} onOpenChange={setMobile}>
        <SheetContent side="right" showCloseButton={false} className="w-[88vw] border-border bg-background p-0 sm:max-w-md" data-lenis-prevent>
          <SheetTitle className="sr-only">منوی دی مد</SheetTitle>
          <div className="flex items-center justify-between border-b border-border p-5">
            <Logo className="text-xl" />
            <button onClick={() => setMobile(false)} className="grid size-11 place-items-center rounded-full border border-border" aria-label="بستن منو">
              <X className="size-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-5">
            <nav className="space-y-1" aria-label="منوی موبایل">
              {nav.map((n, i) => (
                <Link
                  key={n.href}
                  href={n.href}
                  className="flex items-baseline justify-between border-b border-border/60 py-4 text-2xl font-black"
                >
                  {n.label}
                  <span className="font-display text-sm text-muted-foreground italic">0{i + 1}</span>
                </Link>
              ))}
            </nav>
            <p className="mt-8 mb-4 text-xs tracking-[0.3em] text-muted-foreground">دسته‌بندی‌ها</p>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((c) => (
                <Link key={c.slug} href={`/shop?cat=${c.slug}`} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                  <Image src={c.image} alt="" fill sizes="45vw" className="object-cover" />
                  <span className="absolute inset-0 bg-black/45" />
                  <span className="absolute bottom-2.5 start-3 text-sm font-bold">{c.name}</span>
                </Link>
              ))}
            </div>
          </div>
          <div className="border-t border-border p-5">
            <p className="mb-3 text-sm text-muted-foreground">
              پشتیبانی: <a href={`tel:${store.phone}`} className="text-foreground ltr inline-block">{store.phoneFa}</a>
            </p>
            <SocialLinks />
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}
