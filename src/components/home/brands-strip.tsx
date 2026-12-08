import { brands, type Brand } from "@/lib/brands";
import { faNum } from "@/lib/format";
import { Marquee } from "../marquee";

function Logo({ b }: { b: Brand }) {
  const [, , w, h] = b.viewBox.split(" ").map(Number);
  const wide = w / h > 2.2;
  return (
    <li className="group/logo flex h-20 shrink-0 items-center px-8 md:h-24 md:px-12">
      <svg
        viewBox={b.viewBox}
        role="img"
        aria-label={b.name}
        className={`w-auto fill-current text-cream/45 transition-[color,transform] duration-500 group-hover/logo:scale-105 group-hover/logo:text-cream ${wide ? "h-5 md:h-6" : "h-8 md:h-9"}`}
      >
        <path d={b.path} />
      </svg>
    </li>
  );
}

export function BrandsStrip() {
  return (
    <section aria-labelledby="brands-title" className="mx-auto max-w-[1440px] px-5 md:px-8">
      <div className="flex items-stretch overflow-hidden rounded-full border border-border bg-card/40 max-md:flex-col max-md:rounded-3xl">
        <div className="flex shrink-0 items-center gap-4 border-border px-7 py-4 md:border-e md:py-0">
          <span className="relative flex size-2">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60 motion-reduce:hidden" />
            <span className="relative size-2 rounded-full bg-primary" />
          </span>
          <p id="brands-title" className="text-sm leading-6">
            <span className="block font-bold">برندهای اورجینال</span>
            <span className="block text-xs text-muted-foreground">{faNum(brands.length)} برند جهانی در دی مد</span>
          </p>
        </div>
        <Marquee duration={45} gap="0rem" className="mask-fade-x min-w-0 flex-1 max-md:border-t max-md:border-border">
          <ul className="flex items-center">
            {brands.map((b) => (
              <Logo key={b.slug} b={b} />
            ))}
          </ul>
        </Marquee>
      </div>
    </section>
  );
}
