import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { ShopView } from "@/components/shop/shop-view";

export const metadata: Metadata = {
  title: "فروشگاه",
  description: "مشاهده همه‌ی محصولات دی مد با فیلتر دسته‌بندی، رنگ، جنس، سایز و قیمت.",
};

export default function ShopPage() {
  return (
    <>
      <PageHero
        title="فروشگاه"
        en="The Collection"
        image="/img/rack-studio.webp"
        text="همه‌ی کالکشن دی مد در یک نگاه؛ فیلتر کن، مقایسه کن و قطعه‌ی بعدی استایلت را پیدا کن."
        crumbs={[{ href: "/", label: "خانه" }, { label: "فروشگاه" }]}
      />
      <Suspense fallback={<div className="mx-auto h-[60vh] max-w-[1440px]" />}>
        <ShopView />
      </Suspense>
    </>
  );
}
