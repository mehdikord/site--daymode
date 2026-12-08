import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <section className="grain relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-5 pt-32 text-center">
      <div className="pointer-events-none absolute top-1/2 left-1/2 size-[40rem] -translate-1/2 rounded-full bg-primary/20 blur-[140px]" />
      <p className="ltr relative font-display text-[34vw] leading-none text-outline-ember italic md:text-[18rem]">404</p>
      <h1 className="relative -mt-6 text-3xl font-black md:text-5xl">این استایل پیدا نشد!</h1>
      <p className="relative mt-4 text-muted-foreground">صفحه‌ای که دنبالش بودی وجود ندارد یا جابه‌جا شده است.</p>
      <Link href="/shop" className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 font-bold transition hover:bg-ember">
        رفتن به فروشگاه <ArrowLeft className="size-4" />
      </Link>
    </section>
  );
}
