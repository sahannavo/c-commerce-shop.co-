import Image from "next/image";
import Link from "next/link";

const STATS = [
  { value: "200+", label: "International Brands" },
  { value: "2,000+", label: "High-Quality Products" },
  { value: "30,000+", label: "Happy Customers" },
];

function Sparkle({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 104 104"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M52 0C53.7654 27.955 76.0448 50.2347 104 52C76.0448 53.7654 53.7654 76.0448 52 104C50.2347 76.0448 27.955 53.7654 0 52C27.955 50.2347 50.2347 27.955 52 0Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HeroSection() {
  return (
    <section className="relative bg-surface-hero overflow-hidden">
      {/* Desktop Full-Bleed Background Image */}
      <div className="hidden lg:block absolute inset-0 pointer-events-none">
        <Image
          src="/images/hero-bg.jpg"
          alt="Fashion models wearing stylish modern outfits"
          fill
          priority
          sizes="100vw"
          className="object-cover object-right"
        />
        <Sparkle className="w-20 h-20 text-black absolute top-16 right-16" />
        <Sparkle className="w-12 h-12 text-black absolute top-1/2 left-[52%] -translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 lg:pt-0 grid grid-cols-1 lg:grid-cols-2 items-center gap-8">
        {/* Left Copy */}
        <div className="py-4 lg:py-24 space-y-6 sm:space-y-8">
          <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] leading-[1.03] tracking-tight text-black uppercase">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h1>

          <p className="text-sm sm:text-base text-black/60 max-w-[545px] leading-relaxed">
            Browse through our diverse range of meticulously crafted garments,
            designed to bring out your individuality and cater to your sense of
            style.
          </p>

          <div>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center w-full sm:w-auto px-14 py-4 rounded-full bg-black text-white text-base font-medium hover:bg-black/85 transition-colors"
            >
              Shop Now
            </Link>
          </div>

          {/* KPI Stats */}
          <div className="pt-2 sm:pt-4 flex flex-wrap items-center gap-y-5">
            {STATS.map((stat, idx) => (
              <div
                key={stat.label}
                className={`pr-6 sm:pr-8 ${
                  idx > 0
                    ? "sm:pl-8 sm:border-l sm:border-black/10"
                    : ""
                } ${idx === 1 ? "pl-6 border-l border-black/10" : ""}`}
              >
                <p className="text-2xl sm:text-[38px] font-bold text-black leading-tight">
                  {stat.value}
                </p>
                <p className="text-xs sm:text-sm text-black/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Hero Image */}
        <div className="lg:hidden relative h-[400px] sm:h-[500px] w-full self-end">
          <Image
            src="/images/hero-bg.jpg"
            alt="Fashion models wearing stylish modern outfits"
            fill
            priority
            sizes="100vw"
            className="object-cover object-right rounded-t-3xl"
          />
          <Sparkle className="w-14 h-14 text-black absolute top-8 right-4 pointer-events-none" />
          <Sparkle className="w-9 h-9 text-black absolute top-1/2 left-4 -translate-y-1/2 pointer-events-none" />
        </div>
      </div>
    </section>
  );
}
