import { HAPPY_CUSTOMERS } from "@/features/catalog/api/mock-products";
import { fetchProducts } from "@/features/catalog/api/products-api";
import { HeroSection } from "@/features/home/components/HeroSection";
import { BrandStrip } from "@/features/home/components/BrandStrip";
import { ProductShowcase } from "@/features/home/components/ProductShowcase";
import { DressStyleBento } from "@/features/home/components/DressStyleBento";
import { CustomerCarousel } from "@/features/home/components/CustomerCarousel";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const liveProducts = await fetchProducts({ size: 20 });
  const newArrivals = liveProducts.slice(0, 4);
  const topSelling = [...liveProducts]
    .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
    .slice(0, 4);

  return (
    <>
      <HeroSection />
      <BrandStrip />

      <ProductShowcase
        title="NEW ARRIVALS"
        products={newArrivals}
        viewAllHref="/shop?sort=newest"
      />

      <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
        <hr className="border-black/10" />
      </div>

      <ProductShowcase
        title="TOP SELLING"
        products={topSelling}
        viewAllHref="/shop?sort=popular"
      />

      <DressStyleBento />
      <CustomerCarousel reviews={HAPPY_CUSTOMERS} />
    </>
  );
}
