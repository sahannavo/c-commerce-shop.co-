"use client";

import { useState } from "react";
import { Check, ChevronDown, MoreHorizontal, SlidersHorizontal } from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import type { ProductDetail } from "../types";

type TabKey = "details" | "reviews" | "faqs";

interface ProductTabsProps {
  product: ProductDetail;
}

export function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState<TabKey>("reviews");
  const [sortBy, setSortBy] = useState<"latest" | "highest">("latest");
  const [visibleCount, setVisibleCount] = useState(6);

  const sortedReviews = [...product.reviews].sort((a, b) =>
    sortBy === "highest" ? b.rating - a.rating : 0
  );

  const tabs: { key: TabKey; label: string }[] = [
    { key: "details", label: "Product Details" },
    { key: "reviews", label: "Rating & Reviews" },
    { key: "faqs", label: "FAQs" },
  ];

  return (
    <section className="mt-12 sm:mt-16">
      {/* Tab Headers */}
      <div className="grid grid-cols-3 border-b border-black/10">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`pb-4 sm:pb-5 text-sm sm:text-xl text-center transition-colors border-b-2 -mb-px cursor-pointer ${
                isActive
                  ? "border-black text-black font-medium"
                  : "border-transparent text-black/60 hover:text-black"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tab Content */}
      <div className="pt-6 sm:pt-8">
        {activeTab === "details" && (
          <div className="rounded-[20px] border border-black/10 p-6 sm:p-8 space-y-4">
            <h3 className="text-lg sm:text-xl font-bold text-black">
              Garment Specifications
            </h3>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-black/70">
              {product.details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {activeTab === "reviews" && (
          <div className="space-y-6">
            {/* Reviews Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-baseline gap-2">
                <h2 className="text-xl sm:text-2xl font-bold text-black">
                  All Reviews
                </h2>
                <span className="text-sm sm:text-base text-black/60">
                  ({product.reviewCount})
                </span>
              </div>

              <div className="flex items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  aria-label="Filter reviews"
                  className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-surface-muted flex items-center justify-center text-black hover:bg-black/10 transition-colors cursor-pointer"
                >
                  <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" />
                </button>

                <div className="relative">
                  <select
                    value={sortBy}
                    onChange={(e) =>
                      setSortBy(e.target.value as "latest" | "highest")
                    }
                    aria-label="Sort reviews"
                    className="appearance-none bg-surface-muted rounded-full pl-5 pr-10 py-2.5 sm:py-3 text-sm sm:text-base font-medium text-black focus:outline-none cursor-pointer"
                  >
                    <option value="latest">Latest</option>
                    <option value="highest">Highest Rated</option>
                  </select>
                  <ChevronDown className="w-4 h-4 text-black absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                <button
                  type="button"
                  className="px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-black text-white text-sm sm:text-base font-medium hover:bg-black/85 transition-colors cursor-pointer"
                >
                  Write a Review
                </button>
              </div>
            </div>

            {/* Reviews Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {sortedReviews.slice(0, visibleCount).map((review) => (
                <article
                  key={review.id}
                  className="rounded-[20px] border border-black/10 p-6 sm:p-7 space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <RatingStars
                      rating={review.rating}
                      showValue={false}
                      size="md"
                    />
                    <button
                      type="button"
                      aria-label="Review options"
                      className="text-black/40 hover:text-black transition-colors cursor-pointer"
                    >
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </div>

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

                  {review.postedAt && (
                    <p className="text-sm sm:text-base font-medium text-black/60 pt-1">
                      {review.postedAt}
                    </p>
                  )}
                </article>
              ))}
            </div>

            {/* Load More */}
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((c) => c + 4)}
                className="px-9 py-3.5 rounded-full border border-black/15 text-sm sm:text-base font-medium text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                Load More Reviews
              </button>
            </div>
          </div>
        )}

        {activeTab === "faqs" && (
          <div className="space-y-4">
            {product.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-[20px] border border-black/10 p-6 space-y-2"
              >
                <h3 className="text-base sm:text-lg font-bold text-black">
                  {faq.question}
                </h3>
                <p className="text-sm sm:text-base text-black/60 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
