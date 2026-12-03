"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { useCartStore } from "@/features/cart/store/cart-store";
import { RatingStars } from "@/components/ui/RatingStars";
import { PriceTag } from "@/components/ui/PriceTag";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import type { ProductDetail } from "../types";

interface ProductInfoProps {
  product: ProductDetail;
}

export function ProductInfo({ product }: ProductInfoProps) {
  const { addItem } = useCartStore();
  const [selectedColor, setSelectedColor] = useState(
    product.colors[0]?.name ?? ""
  );
  const [selectedSize, setSelectedSize] = useState("Large");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAddToCart = () => {
    addItem({
      slug: product.slug,
      title: product.title,
      size: selectedSize,
      color: selectedColor || "Default",
      price: product.price,
      quantity,
      imageUrl: product.images[0] ?? "",
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  return (
    <div className="flex flex-col justify-between space-y-5">
      <div className="space-y-3.5">
        <h1 className="font-display text-2xl sm:text-[40px] leading-[1.1] text-black uppercase">
          {product.title}
        </h1>

        <RatingStars rating={product.rating} size="md" />

        <PriceTag
          price={product.price}
          originalPrice={product.originalPrice}
          discountPercent={product.discountPercent}
        />

        <p className="text-sm sm:text-base text-black/60 leading-relaxed pt-1">
          {product.description}
        </p>
      </div>

      <hr className="border-black/10" />

      {/* Color Selector */}
      <div className="space-y-3">
        <p className="text-sm sm:text-base text-black/60">Select Colors</p>
        <div className="flex items-center gap-3.5">
          {product.colors.map((color) => {
            const isSelected = selectedColor === color.name;
            return (
              <button
                key={color.name}
                type="button"
                onClick={() => setSelectedColor(color.name)}
                aria-label={`Select color ${color.name}`}
                aria-pressed={isSelected}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer"
                style={{ backgroundColor: color.hex }}
              >
                {isSelected && <Check className="w-4 h-4 text-white stroke-[2.5]" />}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-black/10" />

      {/* Size Selector */}
      <div className="space-y-3">
        <p className="text-sm sm:text-base text-black/60">Choose Size</p>
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          {product.sizes.map((size) => {
            const isSelected = selectedSize === size;
            return (
              <button
                key={size}
                type="button"
                onClick={() => setSelectedSize(size)}
                className={`px-5 sm:px-6 py-2.5 sm:py-3 rounded-full text-sm sm:text-base transition-colors cursor-pointer ${
                  isSelected
                    ? "bg-black text-white font-medium"
                    : "bg-surface-muted text-black/60 hover:text-black"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-black/10" />

      {/* Quantity + Add to Cart */}
      <div className="flex items-center gap-3 sm:gap-5 pt-1">
        <QuantityStepper value={quantity} onChange={setQuantity} />

        <button
          type="button"
          onClick={handleAddToCart}
          className="flex-1 py-3.5 sm:py-4 px-8 rounded-full bg-black text-white text-sm sm:text-base font-medium hover:bg-neutral-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer"
        >
          {added ? "Added to Cart ✓" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
