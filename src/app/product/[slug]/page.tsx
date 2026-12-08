import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCategory, getProduct, products } from "@/lib/data";
import { Crumbs } from "@/components/page-hero";
import { ProductView } from "@/components/product/product-view";
import { ProductTabs } from "@/components/product/product-tabs";
import { SimilarProducts } from "@/components/product/similar-products";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/product/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "محصول یافت نشد" };
  return { title: p.name, description: p.short, openGraph: { images: [p.images[0]] } };
}

/**
 * The page shell stays URL-independent so one prefetched App Shell is shared by
 * every product link; the slug is only read inside the Suspense boundary.
 */
export default function ProductPage({ params }: PageProps<"/product/[slug]">) {
  return (
    <div className="mx-auto max-w-[1440px] px-5 pt-32 md:px-8 md:pt-36">
      <Suspense fallback={<ProductSkeleton />}>
        <ProductContent params={params} />
      </Suspense>
    </div>
  );
}

async function ProductContent({ params }: { params: PageProps<"/product/[slug]">["params"] }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const cat = getCategory(product.category);
  const similar = products.filter((p) => p.category === product.category && p.slug !== product.slug);
  const more = products.filter((p) => p.category !== product.category && p.isBest).slice(0, 8 - similar.length);

  return (
    <>
      <Crumbs
        className="mb-8"
        items={[
          { href: "/", label: "خانه" },
          { href: "/shop", label: "فروشگاه" },
          { href: `/shop?cat=${cat?.slug}`, label: cat?.name ?? "" },
          { label: product.name },
        ]}
      />
      <ProductView product={product} />
      <ProductTabs product={product} />
      <SimilarProducts products={[...similar, ...more]} />
    </>
  );
}

function ProductSkeleton() {
  return (
    <div aria-busy="true" aria-label="در حال بارگذاری محصول" className="animate-pulse">
      <div className="mb-8 h-4 w-64 rounded-full bg-muted" />
      <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <div className="flex flex-col-reverse gap-4 md:flex-row">
          <div className="flex gap-3 md:w-24 md:flex-col">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="aspect-[3/4] w-20 rounded-xl bg-muted md:w-full" />
            ))}
          </div>
          <div className="aspect-[4/5] flex-1 rounded-[28px] bg-muted" />
        </div>
        <div className="space-y-5">
          <div className="h-4 w-24 rounded-full bg-muted" />
          <div className="h-12 w-3/4 rounded-2xl bg-muted" />
          <div className="h-5 w-1/3 rounded-full bg-muted" />
          <div className="h-20 rounded-2xl bg-muted" />
          <div className="h-32 rounded-2xl bg-muted" />
          <div className="h-14 rounded-full bg-muted" />
        </div>
      </div>
    </div>
  );
}
