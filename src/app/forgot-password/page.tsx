"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { AuthSplitLayout } from "@/features/auth/components/AuthSplitLayout";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
  };

  return (
    <AuthSplitLayout>
      {sent ? (
        <div className="space-y-5 text-center">
          <div className="w-12 h-12 rounded-full bg-accent-verified/10 text-accent-verified flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h1 className="font-display text-2xl sm:text-3xl text-black">
            Check Your Email
          </h1>
          <p className="text-sm text-black/60">
            We sent a password reset link to{" "}
            <span className="font-medium text-black">{email}</span>.
          </p>
          <Link
            href="/login"
            className="inline-block w-full py-3 rounded-lg bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors"
          >
            Back to Sign In
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="space-y-1">
            <h1 className="font-display text-3xl sm:text-4xl text-black leading-tight">
              Reset Password
            </h1>
            <p className="text-sm text-black/60">
              Enter your email and we&apos;ll send you a reset link.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="reset-email"
                className="block text-sm font-medium text-black"
              >
                Email
              </label>
              <input
                id="reset-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm text-black placeholder:text-black/40 focus:border-black focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
            >
              Send Reset Link
            </button>
          </form>

          <p className="text-center text-sm text-black/60">
            Remember your password?{" "}
            <Link
              href="/login"
              className="font-semibold text-black hover:underline underline-offset-4"
            >
              Sign In
            </Link>
          </p>
        </div>
      )}
    </AuthSplitLayout>
  );
}
