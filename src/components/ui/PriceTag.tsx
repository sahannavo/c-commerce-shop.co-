interface PriceTagProps {
  price: number;
  originalPrice?: number;
  discountPercent?: number;
}

export function PriceTag({
  price,
  originalPrice,
  discountPercent,
}: PriceTagProps) {
  return (
    <div className="flex items-center gap-2.5 flex-wrap">
      <span className="text-xl sm:text-2xl font-bold text-black">${price}</span>

      {originalPrice !== undefined && (
        <span className="text-xl sm:text-2xl font-bold text-black/40 line-through">
          ${originalPrice}
        </span>
      )}

      {discountPercent !== undefined && (
        <span className="px-3 py-1 rounded-full bg-accent-discount/10 text-accent-discount text-xs font-medium">
          -{discountPercent}%
        </span>
      )}
    </div>
  );
}
