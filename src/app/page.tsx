import {
  HAPPY_CUSTOMERS,
  NEW_ARRIVALS,
  TOP_SELLING,
} from "@/features/catalog/api/mock-products";
import { HeroSection } from "@/features/home/components/HeroSection";
import { BrandStrip } from "@/features/home/components/BrandStrip";
import { ProductShowcase } from "@/features/home/components/ProductShowcase";
import { DressStyleBento } from "@/features/home/components/DressStyleBento";
import { CustomerCarousel } from "@/features/home/components/CustomerCarousel";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BrandStrip />

      <ProductShowcase
        title="NEW ARRIVALS"
        products={NEW_ARRIVALS}
        viewAllHref="/shop?sort=newest"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <hr className="border-black/10" />
      </div>

      <ProductShowcase
        title="TOP SELLING"
        products={TOP_SELLING}
        viewAllHref="/shop?sort=popular"
      />

      <DressStyleBento />
      <CustomerCarousel reviews={HAPPY_CUSTOMERS} />
    </>
  );
}
