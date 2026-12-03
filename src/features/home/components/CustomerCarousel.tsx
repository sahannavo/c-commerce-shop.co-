"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import { TextReveal } from "@/components/ui/TextReveal";
import type { CustomerReview } from "@/features/catalog/types";

interface CustomerCarouselProps {
  reviews: CustomerReview[];
}

export function CustomerCarousel({ reviews }: CustomerCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (!scrollRef.current) return;
    const distance = direction === "left" ? -420 : 420;
    scrollRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

  return (
    <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="flex items-end justify-between gap-4 mb-8 sm:mb-10">
        <TextReveal
          as="h2"
          text="OUR HAPPY CUSTOMERS"
          staggerMs={65}
          className="font-display text-3xl sm:text-5xl text-black uppercase leading-tight"
        />

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous testimonials"
            className="p-2 rounded-full hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5 text-black" />
          </button>
          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next testimonials"
            className="p-2 rounded-full hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <ArrowRight className="w-5 h-5 text-black" />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {reviews.map((review) => (
          <article
            key={review.id}
            className="min-w-[300px] sm:min-w-[380px] lg:min-w-[400px] snap-start rounded-[20px] border border-black/10 bg-white p-6 sm:p-7 space-y-3.5 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
          >
            <RatingStars rating={review.rating} showValue={false} size="md" />

            <div className="flex items-center gap-1.5">
              <h3 className="text-base sm:text-xl font-bold text-black">
                {review.author}
              </h3>
              {review.verified && (
                <span
                  aria-label="Verified buyer"
                  className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-accent-verified text-white"
                >
                  <Check className="w-3 h-3 stroke-[3]" />
                </span>
              )}
            </div>

            <p className="text-sm sm:text-base text-black/60 leading-relaxed">
              &ldquo;{review.comment}&rdquo;
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
