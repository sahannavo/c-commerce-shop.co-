"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useAuthModal } from "@/features/auth/context/AuthModalContext";

export function PromoBanner() {
  const [visible, setVisible] = useState(true);
  const { openAuthModal } = useAuthModal();

  if (!visible) return null;

  return (
    <div className="bg-black text-white text-xs sm:text-sm py-2.5 px-4">
      <div className="max-w-[1240px] mx-auto relative flex items-center justify-center">
        <p className="text-center pr-6 sm:pr-0">
          Sign up and get 20% off to your first order.{" "}
          <button
            type="button"
            onClick={() => openAuthModal("signup")}
            className="underline underline-offset-4 font-medium hover:text-white/80 transition-colors cursor-pointer"
          >
            Sign Up Now
          </button>
        </p>
        <button
          type="button"
          onClick={() => setVisible(false)}
          aria-label="Dismiss promotion banner"
          className="hidden sm:flex items-center justify-center absolute right-0 p-1 text-white/80 hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
