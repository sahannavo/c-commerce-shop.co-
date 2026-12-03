"use client";

import { useEffect, useState } from "react";
import { useSharedOrders } from "@/features/orders/store/orders-store";
import {
  Check,
  ChevronDown,
  MoreHorizontal,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { RatingStars } from "@/components/ui/RatingStars";
import type { CustomerReview } from "@/features/catalog/types";
import type { ProductDetail } from "../types";

type TabKey = "details" | "reviews" | "faqs";

interface ProductTabsProps {
  product: ProductDetail;
}

export function ProductTabs({ product }: ProductTabsProps) {
  const { orders } = useSharedOrders();
  const canReview = orders.some(
    (o) =>
      o.status === "Delivered" &&
      (o.productSlug === product.slug ||
        o.items.toLowerCase().includes(product.title.toLowerCase()))
  );
  const [activeTab, setActiveTab] = useState<TabKey>("reviews");
  const [sortBy, setSortBy] = useState<"latest" | "highest">("latest");
  const [visibleCount, setVisibleCount] = useState(6);
  const [reviews, setReviews] = useState<CustomerReview[]>(product.reviews);
  const [reviewCount, setReviewCount] = useState(product.reviewCount);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(`shopco_reviews_${product.id}`);
      if (raw) {
        const saved = JSON.parse(raw) as CustomerReview[];
        setReviews(saved);
        setReviewCount(saved.length);
      }
    } catch {
      // ignore storage errors
    }
  }, [product.id]);
  const [modalOpen, setModalOpen] = useState(false);
  const [draftAuthor, setDraftAuthor] = useState("");
  const [draftRating, setDraftRating] = useState(5);
  const [draftComment, setDraftComment] = useState("");

  const sortedReviews = [...reviews].sort((a, b) =>
    sortBy === "highest" ? b.rating - a.rating : 0
  );

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftAuthor.trim() || !draftComment.trim()) return;
    const newReview: CustomerReview = {
      id: `p-rev-${Date.now()}`,
      author: draftAuthor.trim(),
      verified: true,
      rating: draftRating,
      comment: draftComment.trim(),
      postedAt: `Posted on ${new Date().toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      })}`,
    };
    const nextReviews = [newReview, ...reviews];
    setReviews(nextReviews);
    setReviewCount(nextReviews.length);
    try {
      window.localStorage.setItem(
        `shopco_reviews_${product.id}`,
        JSON.stringify(nextReviews)
      );
    } catch {
      // ignore storage errors
    }
    setDraftAuthor("");
    setDraftRating(5);
    setDraftComment("");
    setModalOpen(false);
  };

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
                  ({reviewCount})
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

                {canReview && (
                  <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="px-5 sm:px-7 py-2.5 sm:py-3 rounded-full bg-black text-white text-sm sm:text-base font-medium hover:bg-black/85 transition-colors cursor-pointer"
                  >
                    Write a Review
                  </button>
                )}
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

      {/* Write a Review Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-[24px] bg-white p-6 sm:p-8 space-y-5 relative">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold text-black">Write a Review</h3>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="p-1 text-black/60 hover:text-black cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-4">
              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Rating
                </label>
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setDraftRating(star)}
                      aria-label={`Rate ${star} stars`}
                      className="cursor-pointer"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          star <= draftRating
                            ? "text-accent-star fill-accent-star"
                            : "text-black/15 fill-black/15"
                        }`}
                        strokeWidth={0}
                      />
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={draftAuthor}
                  onChange={(e) => setDraftAuthor(e.target.value)}
                  placeholder="e.g. Jordan K."
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Review
                </label>
                <textarea
                  rows={4}
                  required
                  value={draftComment}
                  onChange={(e) => setDraftComment(e.target.value)}
                  placeholder="Share your thoughts on fit, fabric, and style..."
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-full bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
              >
                Submit Review
              </button>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
