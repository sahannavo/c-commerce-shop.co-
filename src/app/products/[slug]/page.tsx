import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TextReveal } from "@/components/ui/TextReveal";
import { ProductCard } from "@/features/catalog/components/ProductCard";
import { ONE_LIFE_PRODUCT } from "@/features/product/api/mock-product-detail";
import { ProductGallery } from "@/features/product/components/ProductGallery";
import { ProductInfo } from "@/features/product/components/ProductInfo";
import { ProductTabs } from "@/features/product/components/ProductTabs";

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await params;
  const product = ONE_LIFE_PRODUCT;

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-8">
      <div className="border-t border-black/10" />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Shop", href: "/shop" },
          { label: "Men", href: "/shop?gender=men" },
          { label: "T-shirts" },
        ]}
      />

      {/* Main Product Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-6">
          <ProductGallery
            title={product.title}
            images={product.images}
            mainImage={product.imageUrl}
          />
        </div>

        <div className="lg:col-span-6">
          <ProductInfo product={product} />
        </div>
      </section>

      {/* Product Details / Rating & Reviews / FAQs */}
      <ProductTabs product={product} />

      {/* You Might Also Like */}
      <section className="mt-16 sm:mt-20">
        <TextReveal
          as="h2"
          text="YOU MIGHT ALSO LIKE"
          staggerMs={65}
          className="font-display text-3xl sm:text-5xl text-center text-black uppercase mb-8 sm:mb-14"
        />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {product.relatedProducts.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}
