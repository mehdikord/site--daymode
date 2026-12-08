"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { getLenis } from "./smooth-scroll";

export function TermsToc({ items }: { items: { id: string; title: string }[] }) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-30% 0px -60% 0px" },
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [items]);

  return (
    <nav aria-label="فهرست" className="lg:sticky lg:top-28 lg:self-start">
      <p className="mb-4 text-xs tracking-[0.3em] text-muted-foreground">فهرست مطالب</p>
      <ul className="no-scrollbar flex gap-2 overflow-x-auto border-border lg:flex-col lg:gap-0 lg:border-e">
        {items.map((i) => (
          <li key={i.id}>
            <a
              href={`#${i.id}`}
              onClick={(e) => {
                const lenis = getLenis();
                if (!lenis) return;
                e.preventDefault();
                lenis.scrollTo(`#${i.id}`, { offset: -120 });
                history.replaceState(null, "", `#${i.id}`);
              }}
              className={cn(
                "relative block rounded-full border px-4 py-2 text-sm whitespace-nowrap transition lg:rounded-none lg:border-0 lg:px-5 lg:py-3",
                active === i.id ? "border-primary text-ember" : "border-border text-muted-foreground hover:text-foreground",
              )}
            >
              {active === i.id && <span className="absolute inset-y-2 -end-px hidden w-0.5 bg-ember lg:block" />}
              {i.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
