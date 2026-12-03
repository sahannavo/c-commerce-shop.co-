const BRANDS = [
  { name: "VERSACE", className: "font-serif tracking-[0.14em]" },
  { name: "ZARA", className: "font-serif tracking-[0.06em] scale-x-110" },
  { name: "GUCCI", className: "font-serif tracking-[0.18em]" },
  { name: "PRADA", className: "font-display tracking-[0.08em]" },
  { name: "Calvin Klein", className: "font-sans font-light tracking-wide" },
];

export function BrandStrip() {
  return (
    <section
      id="brands"
      className="relative bg-black py-8 sm:py-10 overflow-hidden"
    >
      {/* Subtle edge fade */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-black to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-black to-transparent z-10" />

      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[0, 1].map((dupIndex) => (
          <div
            key={dupIndex}
            aria-hidden={dupIndex === 1}
            className="flex items-center shrink-0 gap-12 sm:gap-20 lg:gap-28 pr-12 sm:pr-20 lg:pr-28"
          >
            {BRANDS.map((brand) => (
              <span
                key={`${dupIndex}-${brand.name}`}
                className={`text-white text-2xl sm:text-3xl lg:text-4xl select-none whitespace-nowrap transition-opacity hover:opacity-75 ${brand.className}`}
              >
                {brand.name}
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
