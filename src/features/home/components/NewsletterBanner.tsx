"use client";

import { useState, type FormEvent } from "react";
import { Mail } from "lucide-react";

export function NewsletterBanner() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <div className="bg-black rounded-[20px] px-6 py-8 sm:px-14 sm:py-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8">
      <h2 className="font-display text-3xl sm:text-[40px] leading-[1.1] text-white uppercase max-w-[550px]">
        STAY UPTO DATE ABOUT OUR LATEST OFFERS
      </h2>

      <form
        onSubmit={handleSubmit}
        className="w-full lg:w-[350px] space-y-3 shrink-0"
      >
        <div className="flex items-center gap-3 bg-white rounded-full px-4 py-3">
          <Mail className="w-5 h-5 text-black/40 shrink-0" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            className="w-full bg-transparent text-sm sm:text-base text-black placeholder:text-black/40 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-full bg-white text-black text-sm sm:text-base font-medium hover:bg-white/90 transition-colors cursor-pointer"
        >
          {subscribed ? "Subscribed!" : "Subscribe to Newsletter"}
        </button>
      </form>
    </div>
  );
}
