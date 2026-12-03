"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageSquare, Send, Star } from "lucide-react";
import type { OrderMessage, OrderStatus } from "../store/orders-store";

const STEPS: OrderStatus[] = ["Pending", "Packing", "Shipped", "Delivered"];

interface OrderTrackerAndChatProps {
  orderId: string;
  status: OrderStatus;
  messages: OrderMessage[];
  viewerRole: "CUSTOMER" | "SELLER";
  productSlug?: string;
  onSendMessage: (orderId: string, text: string) => void;
}

export function OrderTrackerAndChat({
  orderId,
  status,
  messages,
  viewerRole,
  productSlug,
  onSendMessage,
}: OrderTrackerAndChatProps) {
  const [chatOpen, setChatOpen] = useState(false);
  const [draft, setDraft] = useState("");

  const activeStepIndex = STEPS.indexOf(status);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    onSendMessage(orderId, draft);
    setDraft("");
  };

  return (
    <div className="mt-4 space-y-3">
      {/* Status Progress Bar */}
      {status === "Cancelled" ? (
        <div className="rounded-xl bg-accent-discount/10 text-accent-discount px-3.5 py-2 text-xs font-medium inline-block">
          Order Cancelled
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-2">
          {STEPS.map((step, idx) => {
            const reached = idx <= activeStepIndex;
            return (
              <div key={step} className="space-y-1.5">
                <div
                  className={`h-1.5 rounded-full transition-colors ${
                    reached ? "bg-accent-verified" : "bg-black/10"
                  }`}
                />
                <p
                  className={`text-[11px] sm:text-xs font-medium ${
                    reached ? "text-accent-verified" : "text-black/40"
                  }`}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>
      )}

      {/* Toggle Chat */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={() => setChatOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-black/70 hover:text-black transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span>
            {viewerRole === "CUSTOMER" ? "Message Seller" : "Message Customer"}
            {messages.length > 0 ? ` (${messages.length})` : ""}
          </span>
        </button>

        {viewerRole === "CUSTOMER" && status === "Delivered" && (
          <Link
            href={
              productSlug
                ? `/products/${productSlug}#reviews`
                : "/shop"
            }
            className="inline-flex items-center gap-1.5 rounded-full bg-black px-3.5 py-1.5 text-xs font-medium text-white hover:bg-black/85 transition-colors"
          >
            <Star className="w-3.5 h-3.5" />
            <span>Write a Review</span>
          </Link>
        )}
      </div>

      {/* Chat Thread */}
      {chatOpen && (
        <div className="rounded-2xl bg-surface-muted p-4 space-y-3">
          {messages.length === 0 ? (
            <p className="text-xs text-black/50">
              No messages yet. Start a conversation about this order.
            </p>
          ) : (
            <div className="space-y-2.5 max-h-48 overflow-y-auto">
              {messages.map((msg) => {
                const isOwn = msg.sender === viewerRole;
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isOwn ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl px-3.5 py-2 text-xs sm:text-sm ${
                        isOwn
                          ? "bg-black text-white"
                          : "bg-white text-black border border-black/10"
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-black/45 mt-0.5 px-1">
                      {msg.sender === "SELLER" ? "Seller" : "Customer"} &middot;{" "}
                      {msg.timestamp}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={
                viewerRole === "CUSTOMER"
                  ? "Ask the seller about your order..."
                  : "Send an update to the customer..."
              }
              className="flex-1 rounded-full bg-white border border-black/15 px-4 py-2 text-xs sm:text-sm focus:border-black focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="w-9 h-9 rounded-full bg-black text-white flex items-center justify-center hover:bg-black/85 transition-colors cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
