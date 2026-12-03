"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { CheckCircle2, Eye, EyeOff, X } from "lucide-react";
import { useAuthModal } from "../context/AuthModalContext";

export function AuthModal() {
  const router = useRouter();
  const { isOpen, mode, closeAuthModal, setMode } = useAuthModal();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetSent, setResetSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (mode === "forgot") {
      setResetSent(true);
      return;
    }

    setLoading(true);
    try {
      const endpoint =
        mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const payload =
        mode === "login" ? { email, password } : { name, email, password };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.message ?? "Authentication failed");
        return;
      }

      closeAuthModal();
      router.push("/profile");
      router.refresh();
    } catch {
      setError("Unable to connect to server");
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (next: "login" | "signup" | "forgot") => {
    setResetSent(false);
    setError(null);
    setMode(next);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={closeAuthModal}
    >
      <div
        className="relative w-full max-w-4xl rounded-[24px] bg-white overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-12"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={closeAuthModal}
          aria-label="Close auth modal"
          className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-surface-muted flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Image Panel with SVG Wave */}
        <div className="hidden md:flex md:col-span-5 relative bg-black overflow-hidden min-h-[500px]">
          <Image
            src="/images/hero-bg.jpg"
            alt="SHOP.CO fashion"
            fill
            sizes="400px"
            className="object-cover object-right opacity-85"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/20" />

          <div className="relative z-10 flex flex-col justify-between p-8 pr-16 text-white">
            <span className="font-display text-2xl tracking-tight">
              SHOP.CO
            </span>
            <div className="space-y-2 pb-4">
              <h2 className="font-display text-2xl leading-tight uppercase">
                FIND CLOTHES THAT MATCHES YOUR STYLE
              </h2>
              <p className="text-xs text-white/80 leading-relaxed">
                Get 20% off your first order and track your deliveries.
              </p>
            </div>
          </div>

          <svg
            viewBox="0 0 120 800"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="absolute top-0 right-0 h-full w-16 text-white pointer-events-none z-20"
          >
            <path
              d="M120,0 L120,800 L18,800 C-8,690 48,590 22,470 C-4,350 72,260 34,140 C12,70 42,25 78,0 Z"
              fill="currentColor"
            />
          </svg>
        </div>

        {/* Right Form Panel */}
        <div className="md:col-span-7 p-6 sm:p-10 flex items-center justify-center">
          <div className="w-full max-w-[360px] space-y-5">
            {mode === "forgot" && resetSent ? (
              <div className="space-y-4 text-center py-6">
                <div className="w-12 h-12 rounded-full bg-accent-verified/10 text-accent-verified flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-display text-2xl text-black">
                  Check Your Email
                </h3>
                <p className="text-sm text-black/60">
                  We sent a reset link to{" "}
                  <span className="font-medium text-black">{email}</span>.
                </p>
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="w-full py-3 rounded-lg bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer"
                >
                  Back to Sign In
                </button>
              </div>
            ) : (
              <>
                <div className="space-y-1">
                  <h3 className="font-display text-2xl sm:text-3xl text-black">
                    {mode === "login"
                      ? "Welcome Back"
                      : mode === "signup"
                        ? "Create Account"
                        : "Reset Password"}
                  </h3>
                  <p className="text-xs sm:text-sm text-black/60">
                    {mode === "login"
                      ? "Sign in to your SHOP.CO account"
                      : mode === "signup"
                        ? "Join SHOP.CO and get 20% off your first order"
                        : "Enter your email to receive a reset link"}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3.5">
                  {mode === "signup" && (
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-black">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-black">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 text-sm focus:border-black focus:outline-none"
                    />
                  </div>

                  {mode !== "forgot" && (
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-black">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full rounded-lg border border-black/20 px-3.5 py-2.5 pr-10 text-sm focus:border-black focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((prev) => !prev)}
                          aria-label="Toggle password visibility"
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
                  )}

                  {mode === "login" && (
                    <div className="flex items-center justify-between text-xs">
                      <label className="flex items-center gap-2 text-black/70 cursor-pointer">
                        <input type="checkbox" className="rounded accent-black" />
                        <span>Remember me</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => switchMode("forgot")}
                        className="text-black/70 hover:text-black hover:underline cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    </div>
                  )}

                  {error && (
                    <p className="text-xs text-accent-discount font-medium">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3 rounded-lg bg-black text-white text-sm font-medium hover:bg-black/85 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {loading
                      ? "Please wait..."
                      : mode === "login"
                        ? "Sign in"
                        : mode === "signup"
                          ? "Sign Up"
                          : "Send Reset Link"}
                  </button>
                </form>

                {mode !== "forgot" && (
                  <>
                    <div className="relative flex items-center justify-center text-xs text-black/50">
                      <span className="bg-white px-3">Or</span>
                    </div>

                    <button
                      type="button"
                      className="w-full py-2.5 rounded-lg border border-black/20 bg-white text-sm font-medium text-black hover:bg-surface-muted transition-colors flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <span className="font-bold">G</span>
                      <span>
                        {mode === "login"
                          ? "Sign in with Google"
                          : "Sign up with Google"}
                      </span>
                    </button>
                  </>
                )}

                <p className="text-center text-xs sm:text-sm text-black/60">
                  {mode === "login" ? (
                    <>
                      Don&apos;t have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("signup")}
                        className="font-semibold text-black hover:underline cursor-pointer"
                      >
                        Sign Up
                      </button>
                    </>
                  ) : (
                    <>
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("login")}
                        className="font-semibold text-black hover:underline cursor-pointer"
                      >
                        Sign In
                      </button>
                    </>
                  )}
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
