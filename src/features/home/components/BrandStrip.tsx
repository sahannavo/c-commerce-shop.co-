const BRANDS = [
  { name: "VERSACE", className: "font-serif tracking-[0.14em]" },
  { name: "ZARA", className: "font-serif tracking-[0.06em] scale-x-110" },
  { name: "GUCCI", className: "font-serif tracking-[0.18em]" },
  { name: "PRADA", className: "font-display tracking-[0.08em]" },
  { name: "Calvin Klein", className: "font-sans font-light tracking-wide" },
];

export function BrandStrip() {
  return (
    <section id="brands" className="bg-black py-8 sm:py-10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-5">
        {BRANDS.map((brand) => (
          <span
            key={brand.name}
            className={`text-white text-2xl sm:text-3xl lg:text-4xl select-none ${brand.className}`}
          >
            {brand.name}
          </span>
        ))}
      </div>
    </section>
  );
}
