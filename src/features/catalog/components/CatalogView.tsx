"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  SlidersHorizontal,
} from "lucide-react";
import type { Product } from "../types";
import { ProductCard } from "./ProductCard";
import { FilterSidebar, type FilterState } from "./FilterSidebar";

interface CatalogViewProps {
  title: string;
  products: Product[];
  initialQuery?: string;
  initialDressStyle?: string;
}

export function CatalogView({
  title,
  products,
  initialQuery = "",
  initialDressStyle,
}: CatalogViewProps) {
  const [draftFilters, setDraftFilters] = useState<FilterState>({
    category: null,
    maxPrice: 300,
    color: "Blue",
    size: "Large",
    dressStyle: initialDressStyle ? initialDressStyle.toLowerCase() : null,
  });
  const [appliedFilters, setAppliedFilters] = useState<FilterState>(draftFilters);
  const [sortBy, setSortBy] = useState<"popular" | "price-asc" | "price-desc">(
    "popular"
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    const q = initialQuery.trim().toLowerCase();
    let list = products.filter((p) => {
      if (
        q &&
        !p.title.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      if (appliedFilters.category && p.category !== appliedFilters.category) {
        return false;
      }
      if (p.price > appliedFilters.maxPrice) {
        return false;
      }
      if (
        appliedFilters.dressStyle &&
        p.dressStyle !== appliedFilters.dressStyle
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, appliedFilters, sortBy, initialQuery]);

  const handleFilterChange = (next: FilterState) => {
    setDraftFilters(next);
    setAppliedFilters(next);
  };

  const handleApply = () => {
    setAppliedFilters(draftFilters);
    setMobileFiltersOpen(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
      {/* Desktop Sidebar */}
      <div className="hidden lg:block lg:col-span-3">
        <FilterSidebar
          filters={draftFilters}
          onChange={handleFilterChange}
          onApply={handleApply}
        />
      </div>

      {/* Main Catalog */}
      <div className="lg:col-span-9 space-y-6">
        {/* Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h1 className="text-2xl sm:text-[32px] font-bold text-black capitalize">
            {title}
          </h1>

          <div className="flex items-center gap-3 sm:gap-4 text-sm sm:text-base text-black/60">
            <span>
              Showing 1-{filteredProducts.length} of 100 Products
            </span>

            <div className="hidden sm:flex items-center gap-1.5">
              <span>Sort by:</span>
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(
                      e.target.value as "popular" | "price-asc" | "price-desc"
                    )
                  }
                  aria-label="Sort products"
                  className="appearance-none bg-transparent pr-5 font-medium text-black focus:outline-none cursor-pointer"
                >
                  <option value="popular">Most Popular</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <ChevronDown className="w-4 h-4 text-black absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen(true)}
              aria-label="Open filters"
              className="lg:hidden w-9 h-9 rounded-full bg-surface-muted flex items-center justify-center text-black cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-6 sm:gap-x-5 sm:gap-y-9">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="rounded-[20px] border border-black/10 p-12 text-center space-y-3">
            <p className="text-lg font-bold text-black">No products found</p>
            <p className="text-sm text-black/60">
              Try adjusting your price range or clearing category filters.
            </p>
          </div>
        )}

        <hr className="border-black/10 pt-2" />

        {/* Pagination */}
        <div className="flex items-center justify-between gap-2 pt-1">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-black/15 text-sm font-medium text-black hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="flex items-center gap-1 sm:gap-2">
            {[1, 2, 3, "...", 8, 9, 10].map((page, idx) =>
              page === "..." ? (
                <span key={`dots-${idx}`} className="px-2 text-black/50">
                  ...
                </span>
              ) : (
                <button
                  key={page}
                  type="button"
                  onClick={() => setCurrentPage(Number(page))}
                  className={`w-9 h-9 sm:w-10 sm:h-10 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    currentPage === page
                      ? "bg-black/5 text-black"
                      : "text-black/50 hover:text-black"
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(10, p + 1))}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-black/15 text-sm font-medium text-black hover:bg-surface-muted transition-colors cursor-pointer"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-black/40 flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="w-full max-h-[88vh] overflow-y-auto bg-white rounded-t-[24px] sm:rounded-[24px]">
            <FilterSidebar
              filters={draftFilters}
              onChange={setDraftFilters}
              onApply={handleApply}
              onClose={() => setMobileFiltersOpen(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
}
