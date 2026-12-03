"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Tag, Trash2 } from "lucide-react";
import { QuantityStepper } from "@/components/ui/QuantityStepper";

interface CartItem {
  id: string;
  slug: string;
  title: string;
  size: string;
  color: string;
  price: number;
  quantity: number;
  imageUrl: string;
}

const INITIAL_CART_ITEMS: CartItem[] = [
  {
    id: "cart-1",
    slug: "gradient-graphic-t-shirt",
    title: "Gradient Graphic T-shirt",
    size: "Large",
    color: "White",
    price: 145,
    quantity: 1,
    imageUrl: "/images/products/gradient-graphic-t-shirt.png",
  },
  {
    id: "cart-2",
    slug: "checkered-shirt",
    title: "Checkered Shirt",
    size: "Medium",
    color: "Red",
    price: 180,
    quantity: 1,
    imageUrl: "/images/products/checkered-shirt.png",
  },
  {
    id: "cart-3",
    slug: "skinny-fit-jeans",
    title: "Skinny Fit Jeans",
    size: "Large",
    color: "Blue",
    price: 240,
    quantity: 1,
    imageUrl: "/images/products/skinny-fit-jeans.png",
  },
];

export function CartView() {
  const [items, setItems] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [promoCode, setPromoCode] = useState("");
  const [discountRate, setDiscountRate] = useState(0.2);
  const [promoMessage, setPromoMessage] = useState<string | null>(null);

  const updateQuantity = (id: string, nextQty: number) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (!code) return;
    if (code === "SHOP20" || code === "SAVE20") {
      setDiscountRate(0.2);
      setPromoMessage("20% discount applied!");
    } else {
      setPromoMessage("Promo code applied.");
    }
    setPromoCode("");
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = Math.round(subtotal * discountRate);
  const deliveryFee = items.length > 0 ? 15 : 0;
  const total = subtotal - discount + deliveryFee;

  if (items.length === 0) {
    return (
      <div className="rounded-[20px] border border-black/10 p-12 text-center space-y-4">
        <h2 className="text-2xl font-bold text-black">Your cart is empty</h2>
        <p className="text-sm sm:text-base text-black/60">
          Looks like you haven&apos;t added any items yet.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center px-10 py-3.5 rounded-full bg-black text-white text-sm sm:text-base font-medium hover:bg-black/85 transition-colors"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
      {/* Left: Cart Items */}
      <div className="lg:col-span-7 rounded-[20px] border border-black/10 bg-white px-4 sm:px-6 divide-y divide-black/10">
        {items.map((item) => (
          <div
            key={item.id}
            className="py-5 sm:py-6 flex gap-4 items-stretch"
          >
            {/* Thumbnail */}
            <Link
              href={`/products/${item.slug}`}
              className="relative w-24 h-24 sm:w-[124px] sm:h-[124px] rounded-[12px] bg-surface-card overflow-hidden shrink-0"
            >
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                sizes="124px"
                className="object-cover object-center"
              />
            </Link>

            {/* Details & Controls */}
            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="space-y-0.5">
                  <Link
                    href={`/products/${item.slug}`}
                    className="text-base sm:text-xl font-bold text-black hover:text-black/75 transition-colors line-clamp-1"
                  >
                    {item.title}
                  </Link>
                  <p className="text-xs sm:text-sm text-black">
                    Size: <span className="text-black/60">{item.size}</span>
                  </p>
                  <p className="text-xs sm:text-sm text-black">
                    Color: <span className="text-black/60">{item.color}</span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => removeItem(item.id)}
                  aria-label={`Remove ${item.title}`}
                  className="p-1 text-accent-discount hover:opacity-75 transition-opacity cursor-pointer"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3">
                <span className="text-xl sm:text-2xl font-bold text-black">
                  ${item.price}
                </span>

                <QuantityStepper
                  value={item.quantity}
                  onChange={(qty) => updateQuantity(item.id, qty)}
                  size="sm"
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Right: Order Summary */}
      <div className="lg:col-span-5 rounded-[20px] border border-black/10 bg-white p-5 sm:p-6 space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold text-black">
          Order Summary
        </h2>

        <div className="space-y-4 text-base sm:text-xl">
          <div className="flex items-center justify-between">
            <span className="text-black/60">Subtotal</span>
            <span className="font-bold text-black tabular-nums">${subtotal}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-black/60">
              Discount (-{Math.round(discountRate * 100)}%)
            </span>
            <span className="font-bold text-accent-discount tabular-nums">
              -${discount}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-black/60">Delivery Fee</span>
            <span className="font-bold text-black tabular-nums">
              ${deliveryFee}
            </span>
          </div>

          <hr className="border-black/10" />

          <div className="flex items-center justify-between">
            <span className="text-black">Total</span>
            <span className="text-xl sm:text-2xl font-bold text-black tabular-nums">
              ${total}
            </span>
          </div>
        </div>

        {/* Promo Code */}
        <form onSubmit={handleApplyPromo} className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="flex-1 flex items-center gap-2.5 bg-surface-muted rounded-full px-4 py-3">
              <Tag className="w-5 h-5 text-black/40 shrink-0" />
              <input
                type="text"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                placeholder="Add promo code"
                className="w-full bg-transparent text-sm sm:text-base text-black placeholder:text-black/40 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="px-7 sm:px-9 py-3 rounded-full bg-black text-white text-sm sm:text-base font-medium hover:bg-black/85 transition-colors cursor-pointer"
            >
              Apply
            </button>
          </div>
          {promoMessage && (
            <p className="text-xs text-accent-verified pl-2">{promoMessage}</p>
          )}
        </form>

        {/* Checkout CTA */}
        <Link
          href="/checkout"
          className="w-full py-4 rounded-full bg-black text-white text-sm sm:text-base font-medium flex items-center justify-center gap-2.5 hover:bg-neutral-800 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          <span>Go to Checkout</span>
          <ArrowRight className="w-5 h-5" />
        </Link>
      </div>
    </div>
  );
}
