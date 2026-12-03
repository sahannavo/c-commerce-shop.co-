import Link from "next/link";
import { TextReveal } from "@/components/ui/TextReveal";
import { ProductCard } from "@/features/catalog/components/ProductCard";
import type { Product } from "@/features/catalog/types";

interface ProductShowcaseProps {
  title: string;
  products: Product[];
  viewAllHref: string;
}

export function ProductShowcase({
  title,
  products,
  viewAllHref,
}: ProductShowcaseProps) {
  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <TextReveal
        as="h2"
        text={title}
        staggerMs={65}
        className="font-display text-3xl sm:text-5xl text-center text-black uppercase mb-8 sm:mb-14"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="mt-8 sm:mt-10 flex justify-center">
        <Link
          href={viewAllHref}
          className="inline-flex items-center justify-center w-full sm:w-auto px-14 py-3.5 rounded-full border border-black/15 text-sm sm:text-base font-medium text-black hover:bg-black hover:text-white hover:scale-[1.03] active:scale-[0.98] transition-all duration-200"
        >
          View All
        </Link>
      </div>
    </section>
  );
}
