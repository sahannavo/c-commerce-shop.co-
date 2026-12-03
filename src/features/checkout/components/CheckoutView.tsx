"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, CreditCard, Lock, Truck } from "lucide-react";
import { useCartStore } from "@/features/cart/store/cart-store";
import { useSharedOrders } from "@/features/orders/store/orders-store";

type PaymentMethod = "card" | "cod" | "wallet";

export function CheckoutView() {
  const { items, clearCart } = useCartStore();
  const { addOrder } = useSharedOrders();
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("card");
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discount = Math.round(subtotal * 0.2);
  const deliveryFee = items.length > 0 ? 15 : 0;
  const total = subtotal - discount + deliveryFee;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const orderId = `ORD-${Math.floor(1046 + Math.random() * 900)}`;
    const itemsSummary = items
      .map((i) => `${i.title} (${i.size}, ${i.color}) x${i.quantity}`)
      .join(", ");

    addOrder({
      id: orderId,
      customer: customerName.trim() || "Customer",
      phone: customerPhone.trim() || undefined,
      address: customerAddress.trim() || undefined,
      productSlug: items[0]?.slug,
      items: itemsSummary,
      total,
      date: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "2-digit",
        year: "numeric",
      }),
      status: "Pending",
    });

    clearCart();
    setPlacedOrderId(orderId);
  };

  if (placedOrderId) {
    return (
      <div className="max-w-xl mx-auto rounded-[20px] border border-black/10 bg-white p-8 sm:p-12 text-center space-y-5">
        <div className="w-16 h-16 rounded-full bg-accent-verified/10 text-accent-verified flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9" />
        </div>
        <h2 className="font-display text-2xl sm:text-3xl text-black uppercase">
          ORDER CONFIRMED!
        </h2>
        <p className="text-sm sm:text-base text-black/60">
          Thank you for your purchase. Your order{" "}
          <span className="font-bold text-black">{placedOrderId}</span> is now
          being prepared.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/profile"
            className="px-8 py-3.5 rounded-full bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors"
          >
            Track Order
          </Link>
          <Link
            href="/shop"
            className="px-8 py-3.5 rounded-full border border-black/15 text-black text-sm font-medium hover:bg-surface-muted transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handlePlaceOrder}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
    >
      {/* Left: Shipping & Payment */}
      <div className="lg:col-span-7 space-y-6">
        {/* Shipping Details */}
        <div className="rounded-[20px] border border-black/10 bg-white p-6 space-y-5">
          <h2 className="text-xl font-bold text-black">Shipping Information</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Full Name
              </label>
              <input
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Alex Mercer"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="alex@shop.co"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Street Address
              </label>
              <input
                type="text"
                required
                value={customerAddress}
                onChange={(e) => setCustomerAddress(e.target.value)}
                placeholder="742 Evergreen Terrace"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Phone Number
              </label>
              <input
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder="+1 555 0199"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                City
              </label>
              <input
                type="text"
                required
                placeholder="New York"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-black">
                Postal Code
              </label>
              <input
                type="text"
                required
                placeholder="10001"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Payment Method */}
        <div className="rounded-[20px] border border-black/10 bg-white p-6 space-y-5">
          <h2 className="text-xl font-bold text-black">Payment Method</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { key: "card" as const, label: "Credit Card", icon: CreditCard },
              { key: "cod" as const, label: "Cash on Delivery", icon: Truck },
              { key: "wallet" as const, label: "Digital Wallet", icon: Lock },
            ].map((method) => {
              const Icon = method.icon;
              const active = paymentMethod === method.key;
              return (
                <button
                  key={method.key}
                  type="button"
                  onClick={() => setPaymentMethod(method.key)}
                  className={`flex items-center gap-2.5 p-3.5 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "border-black bg-black text-white"
                      : "border-black/15 bg-white text-black hover:bg-surface-muted"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{method.label}</span>
                </button>
              );
            })}
          </div>

          {paymentMethod === "card" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="sm:col-span-2 space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Card Number
                </label>
                <input
                  type="text"
                  required
                  placeholder="4242 •••• •••• 4242"
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  Expiry Date
                </label>
                <input
                  type="text"
                  required
                  placeholder="MM / YY"
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-sm font-medium text-black">
                  CVC
                </label>
                <input
                  type="text"
                  required
                  placeholder="123"
                  className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm focus:border-black focus:outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right: Order Summary */}
      <div className="lg:col-span-5 rounded-[20px] border border-black/10 bg-white p-6 space-y-5">
        <h2 className="text-xl font-bold text-black">Order Summary</h2>

        <div className="space-y-2.5 text-sm">
          {items.map((item) => (
            <div key={item.id} className="flex items-center justify-between">
              <span className="text-black/70">
                {item.title} &times; {item.quantity}
              </span>
              <span className="font-medium text-black tabular-nums">
                ${item.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        <hr className="border-black/10" />

        <div className="space-y-3 text-base">
          <div className="flex items-center justify-between">
            <span className="text-black/60">Subtotal</span>
            <span className="font-bold text-black tabular-nums">${subtotal}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-black/60">Discount (-20%)</span>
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
          <div className="flex items-center justify-between text-lg">
            <span className="text-black">Total</span>
            <span className="font-bold text-black tabular-nums">${total}</span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full py-4 rounded-full bg-black text-white text-sm sm:text-base font-medium flex items-center justify-center gap-2.5 hover:bg-black/85 transition-colors cursor-pointer"
        >
          <span>Place Order</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
}
