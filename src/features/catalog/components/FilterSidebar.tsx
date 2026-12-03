"use client";

import { useState } from "react";
import {
  Check,
  ChevronRight,
  ChevronUp,
  SlidersHorizontal,
  X,
} from "lucide-react";

const CATEGORIES = ["T-shirts", "Shorts", "Shirts", "Hoodie", "Jeans"];

const COLORS = [
  { name: "Green", hex: "#00C12B" },
  { name: "Red", hex: "#F50606" },
  { name: "Yellow", hex: "#F5DD06" },
  { name: "Orange", hex: "#F57906" },
  { name: "Cyan", hex: "#06CAF5" },
  { name: "Blue", hex: "#063AF5" },
  { name: "Purple", hex: "#7D06F5" },
  { name: "Pink", hex: "#F506A4" },
  { name: "White", hex: "#FFFFFF", border: true },
  { name: "Black", hex: "#000000" },
];

const SIZES = [
  "XX-Small",
  "X-Small",
  "Small",
  "Medium",
  "Large",
  "X-Large",
  "XX-Large",
  "3X-Large",
  "4X-Large",
];

const DRESS_STYLES = ["Casual", "Formal", "Party", "Gym"];

export interface FilterState {
  category: string | null;
  maxPrice: number;
  color: string;
  size: string;
  dressStyle: string | null;
}

interface FilterSidebarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onApply: () => void;
  onClose?: () => void;
}

export function FilterSidebar({
  filters,
  onChange,
  onApply,
  onClose,
}: FilterSidebarProps) {
  const [openSections, setOpenSections] = useState({
    price: true,
    colors: true,
    size: true,
    style: true,
  });

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <aside className="rounded-[20px] border border-black/10 bg-white p-5 sm:p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-black">Filters</h2>
        {onClose ? (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="p-1 text-black/60 hover:text-black cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <SlidersHorizontal className="w-5 h-5 text-black/40" />
        )}
      </div>

      <hr className="border-black/10" />

      {/* Categories */}
      <ul className="space-y-3">
        {CATEGORIES.map((cat) => {
          const isActive = filters.category === cat.toLowerCase();
          return (
            <li key={cat}>
              <button
                type="button"
                onClick={() =>
                  onChange({
                    ...filters,
                    category: isActive ? null : cat.toLowerCase(),
                  })
                }
                className={`w-full flex items-center justify-between text-base transition-colors cursor-pointer ${
                  isActive
                    ? "text-black font-semibold"
                    : "text-black/60 hover:text-black"
                }`}
              >
                <span>{cat}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </li>
          );
        })}
      </ul>

      <hr className="border-black/10" />

      {/* Price */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => toggleSection("price")}
          className="w-full flex items-center justify-between text-xl font-bold text-black cursor-pointer"
        >
          <span>Price</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${
              openSections.price ? "" : "rotate-180"
            }`}
          />
        </button>

        {openSections.price && (
          <div className="space-y-2">
            <input
              type="range"
              min={50}
              max={300}
              step={10}
              value={filters.maxPrice}
              onChange={(e) =>
                onChange({ ...filters, maxPrice: Number(e.target.value) })
              }
              aria-label="Maximum price"
              className="w-full accent-black cursor-pointer"
            />
            <div className="flex items-center justify-between text-sm font-medium text-black">
              <span>$50</span>
              <span>${filters.maxPrice}</span>
            </div>
          </div>
        )}
      </div>

      <hr className="border-black/10" />

      {/* Colors */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => toggleSection("colors")}
          className="w-full flex items-center justify-between text-xl font-bold text-black cursor-pointer"
        >
          <span>Colors</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${
              openSections.colors ? "" : "rotate-180"
            }`}
          />
        </button>

        {openSections.colors && (
          <div className="grid grid-cols-5 gap-3">
            {COLORS.map((c) => {
              const isSelected = filters.color === c.name;
              const isLight = c.name === "White" || c.name === "Yellow";
              return (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => onChange({ ...filters, color: c.name })}
                  aria-label={`Filter by ${c.name}`}
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-transform hover:scale-105 cursor-pointer ${
                    c.border ? "border border-black/20" : ""
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {isSelected && (
                    <Check
                      className={`w-4 h-4 stroke-[2.5] ${
                        isLight ? "text-black" : "text-white"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <hr className="border-black/10" />

      {/* Size */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => toggleSection("size")}
          className="w-full flex items-center justify-between text-xl font-bold text-black cursor-pointer"
        >
          <span>Size</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${
              openSections.size ? "" : "rotate-180"
            }`}
          />
        </button>

        {openSections.size && (
          <div className="flex flex-wrap gap-2">
            {SIZES.map((s) => {
              const isSelected = filters.size === s;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => onChange({ ...filters, size: s })}
                  className={`px-4 py-2 rounded-full text-sm transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-black text-white font-medium"
                      : "bg-surface-muted text-black/60 hover:text-black"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        )}
      </div>

      <hr className="border-black/10" />

      {/* Dress Style */}
      <div className="space-y-4">
        <button
          type="button"
          onClick={() => toggleSection("style")}
          className="w-full flex items-center justify-between text-xl font-bold text-black cursor-pointer"
        >
          <span>Dress Style</span>
          <ChevronUp
            className={`w-4 h-4 transition-transform ${
              openSections.style ? "" : "rotate-180"
            }`}
          />
        </button>

        {openSections.style && (
          <ul className="space-y-3">
            {DRESS_STYLES.map((style) => {
              const isActive = filters.dressStyle === style.toLowerCase();
              return (
                <li key={style}>
                  <button
                    type="button"
                    onClick={() =>
                      onChange({
                        ...filters,
                        dressStyle: isActive ? null : style.toLowerCase(),
                      })
                    }
                    className={`w-full flex items-center justify-between text-base transition-colors cursor-pointer ${
                      isActive
                        ? "text-black font-semibold"
                        : "text-black/60 hover:text-black"
                    }`}
                  >
                    <span>{style}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <button
        type="button"
        onClick={onApply}
        className="w-full py-3.5 rounded-full bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
      >
        Apply Filter
      </button>
    </aside>
  );
}
