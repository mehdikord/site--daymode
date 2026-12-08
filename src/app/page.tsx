import { Hero } from "@/components/home/hero";
import { Categories } from "@/components/home/categories";
import { NewArrivals } from "@/components/home/new-arrivals";
import { BestSellers } from "@/components/home/best-sellers";
import { FlashDeals } from "@/components/home/flash-deals";
import { Features } from "@/components/home/features";
import { BrandsStrip } from "@/components/home/brands-strip";
import { Testimonials } from "@/components/home/testimonials";
import { CTA } from "@/components/home/cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <NewArrivals />
      <BestSellers />
      <FlashDeals />
      <Features />
      <BrandsStrip />
      <Testimonials />
      <CTA />
    </>
  );
}
