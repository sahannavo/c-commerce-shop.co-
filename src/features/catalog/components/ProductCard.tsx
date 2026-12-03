import Image from "next/image";
import Link from "next/link";
import { RatingStars } from "@/components/ui/RatingStars";
import { PriceTag } from "@/components/ui/PriceTag";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block space-y-3 focus:outline-none"
    >
      <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-surface-card transition-all duration-300 group-hover:-translate-y-1.5 group-hover:shadow-xl">
        <Image
          src={product.imageUrl}
          alt={product.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover object-center group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="space-y-1.5">
        <h3 className="text-base sm:text-lg font-bold text-black group-hover:text-black/75 transition-colors line-clamp-1">
          {product.title}
        </h3>
        <RatingStars rating={product.rating} />
        <PriceTag
          price={product.price}
          originalPrice={product.originalPrice}
          discountPercent={product.discountPercent}
        />
      </div>
    </Link>
  );
}
