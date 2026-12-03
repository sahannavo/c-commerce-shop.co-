import { Star } from "lucide-react";

interface RatingStarsProps {
  rating: number;
  showValue?: boolean;
  size?: "sm" | "md";
}

export function RatingStars({
  rating,
  showValue = true,
  size = "sm",
}: RatingStarsProps) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating - fullStars >= 0.5;
  const iconSize = size === "sm" ? "w-4 h-4" : "w-5 h-5";

  return (
    <div className="flex items-center gap-2">
      <div
        className="flex items-center gap-0.5"
        aria-label={`Rated ${rating} out of 5`}
      >
        {Array.from({ length: 5 }).map((_, idx) => {
          const isFull = idx < fullStars;
          const isHalf = !isFull && idx === fullStars && hasHalfStar;

          return (
            <span key={idx} className="relative inline-flex">
              <Star
                className={`${iconSize} text-black/15 fill-black/15`}
                strokeWidth={0}
              />
              {(isFull || isHalf) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: isFull ? "100%" : "50%" }}
                >
                  <Star
                    className={`${iconSize} text-accent-star fill-accent-star`}
                    strokeWidth={0}
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>

      {showValue && (
        <span className="text-xs sm:text-sm text-black">
          {rating.toFixed(1)}
          <span className="text-black/60">/5</span>
        </span>
      )}
    </div>
  );
}
