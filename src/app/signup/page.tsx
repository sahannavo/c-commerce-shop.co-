"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { AuthSplitLayout } from "@/features/auth/components/AuthSplitLayout";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <AuthSplitLayout>
      <div className="space-y-6">
        <div className="space-y-1">
          <h1 className="font-display text-3xl sm:text-4xl text-black leading-tight">
            Create Account
          </h1>
          <p className="text-sm text-black/60">
            Join SHOP.CO and get 20% off your first order
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="signup-name"
              className="block text-sm font-medium text-black"
            >
              Full Name
            </label>
            <input
              id="signup-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm text-black placeholder:text-black/40 focus:border-black focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="signup-email"
              className="block text-sm font-medium text-black"
            >
              Email
            </label>
            <input
              id="signup-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full rounded-lg border border-black/20 px-4 py-2.5 text-sm text-black placeholder:text-black/40 focus:border-black focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="signup-password"
              className="block text-sm font-medium text-black"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="signup-password"
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full rounded-lg border border-black/20 px-4 py-2.5 pr-10 text-sm text-black placeholder:text-black/40 focus:border-black focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-black/45 hover:text-black cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-lg bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
          >
            Sign Up
          </button>
        </form>

        <div className="relative flex items-center justify-center text-xs text-black/50">
          <span className="bg-white px-3">Or</span>
        </div>

        <button
          type="button"
          className="w-full py-2.5 rounded-lg border border-black/20 bg-white text-sm font-medium text-black hover:bg-surface-muted transition-colors flex items-center justify-center gap-2.5 cursor-pointer"
        >
          <span className="font-bold text-base">G</span>
          <span>Sign up with Google</span>
        </button>

        <p className="text-center text-sm text-black/60">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-black hover:underline underline-offset-4"
          >
            Sign In
          </Link>
        </p>
      </div>
    </AuthSplitLayout>
  );
}
