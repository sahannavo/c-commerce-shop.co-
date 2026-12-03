"use client";

import { Minus, Plus } from "lucide-react";

interface QuantityStepperProps {
  value: number;
  onChange: (next: number) => void;
  min?: number;
  max?: number;
  size?: "sm" | "md";
}

export function QuantityStepper({
  value,
  onChange,
  min = 1,
  max = 99,
  size = "md",
}: QuantityStepperProps) {
  const padding = size === "sm" ? "px-3 py-1.5 gap-3" : "px-5 py-3.5 gap-6";

  return (
    <div
      className={`inline-flex items-center justify-between rounded-full bg-surface-muted ${padding}`}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
        className="text-black disabled:opacity-30 hover:opacity-70 transition-opacity cursor-pointer disabled:cursor-not-allowed"
      >
        <Minus className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>

      <span className="text-sm sm:text-base font-medium tabular-nums min-w-[1.5ch] text-center">
        {value}
      </span>

      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
        className="text-black disabled:opacity-30 hover:opacity-70 transition-opacity cursor-pointer disabled:cursor-not-allowed"
      >
        <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
      </button>
    </div>
  );
}
