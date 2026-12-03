import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

interface AuthSplitLayoutProps {
  children: React.ReactNode;
}

export function AuthSplitLayout({ children }: AuthSplitLayoutProps) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white relative overflow-hidden">
      {/* Left Image Panel with Organic SVG Wave Edge */}
      <div className="hidden lg:flex lg:col-span-6 relative bg-black overflow-hidden">
        <Image
          src="/images/hero-bg.jpg"
          alt="SHOP.CO fashion showcase"
          fill
          priority
          sizes="50vw"
          className="object-cover object-right opacity-85"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20" />

        {/* Overlay Branding */}
        <div className="relative z-10 flex flex-col justify-between p-12 xl:p-16 pr-24 text-white w-full">
          <Link
            href="/"
            className="font-display text-3xl tracking-tight text-white"
          >
            SHOP.CO
          </Link>

          <div className="space-y-4 max-w-md pb-8">
            <h2 className="font-display text-3xl xl:text-4xl leading-tight uppercase">
              FIND CLOTHES THAT MATCHES YOUR STYLE
            </h2>
            <p className="text-sm text-white/80 leading-relaxed">
              Sign in to track your orders, save your favorite looks, and get
              20% off your first order.
            </p>
          </div>
        </div>

        {/* Organic SVG Wave Divider */}
        <svg
          viewBox="0 0 120 800"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="absolute top-0 right-0 h-full w-24 xl:w-32 text-white pointer-events-none z-20"
        >
          <path
            d="M120,0 L120,800 L18,800 C-8,690 48,590 22,470 C-4,350 72,260 34,140 C12,70 42,25 78,0 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* Right Form Panel */}
      <div className="lg:col-span-6 flex items-center justify-center px-6 py-12 sm:px-12 relative">
        <Link
          href="/"
          className="absolute top-6 right-6 sm:top-8 sm:right-8 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-black/15 text-xs sm:text-sm font-medium text-black hover:bg-surface-muted transition-colors z-20"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Home</span>
        </Link>

        <div className="w-full max-w-[400px] relative z-10">{children}</div>

        {/* Subtle Decorative Corner Arcs */}
        <svg
          viewBox="0 0 160 160"
          aria-hidden="true"
          className="hidden sm:block absolute bottom-0 right-0 w-36 h-36 text-black pointer-events-none"
        >
          <circle cx="150" cy="150" r="105" fill="currentColor" />
          <circle
            cx="150"
            cy="150"
            r="122"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <circle
            cx="150"
            cy="150"
            r="138"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          />
        </svg>
      </div>
    </div>
  );
}
