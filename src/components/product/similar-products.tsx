"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Product } from "@/lib/data";
import { ProductCard } from "../product-card";
import { SectionHeading } from "../section-heading";

export function SimilarProducts({ products }: { products: Product[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <section className="mt-16 border-t border-border pt-24">
      <div className="flex items-end justify-between gap-6">
        <SectionHeading kicker="محصولات مشابه" title="شاید این‌ها را هم" accent="بپسندی" en="You may also like" />
        <div className="hidden gap-2 md:flex">
          <button onClick={() => scroll(1)} className="grid size-12 place-items-center rounded-full border border-border transition hover:border-primary hover:bg-primary" aria-label="قبلی">
            <ChevronRight className="size-5" />
          </button>
          <button onClick={() => scroll(-1)} className="grid size-12 place-items-center rounded-full border border-border transition hover:border-primary hover:bg-primary" aria-label="بعدی">
            <ChevronLeft className="size-5" />
          </button>
        </div>
      </div>
      <div ref={track} className="no-scrollbar -mx-5 mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 md:-mx-8 md:px-8" data-lenis-prevent-wheel>
        {products.map((p) => (
          <div key={p.slug} className="w-[66vw] shrink-0 snap-start sm:w-[280px] lg:w-[calc((100%-3.75rem)/4)]">
            <ProductCard product={p} sizes="(min-width:1024px) 23vw, 66vw" />
          </div>
        ))}
      </div>
    </section>
  );
}
