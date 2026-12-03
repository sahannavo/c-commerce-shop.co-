import Link from "next/link";
import { NewsletterBanner } from "@/features/home/components/NewsletterBanner";

const FOOTER_COLUMNS = [
  {
    title: "COMPANY",
    links: ["About", "Features", "Works", "Career"],
  },
  {
    title: "HELP",
    links: [
      "Customer Support",
      "Delivery Details",
      "Terms & Conditions",
      "Privacy Policy",
    ],
  },
  {
    title: "FAQ",
    links: ["Account", "Manage Deliveries", "Orders", "Payments"],
  },
  {
    title: "RESOURCES",
    links: [
      "Free eBooks",
      "Development Tutorial",
      "How to - Blog",
      "Youtube Playlist",
    ],
  },
];

const PAYMENT_METHODS = ["VISA", "Mastercard", "PayPal", "Apple Pay", "G Pay"];

export function Footer() {
  return (
    <footer className="relative mt-28 sm:mt-36 bg-surface-muted">
      {/* Overlapping Newsletter Banner */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 -translate-y-1/2">
        <NewsletterBanner />
      </div>

      {/* Main Footer Columns */}
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 -mt-12 sm:-mt-16 pb-12">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12 pb-12 border-b border-black/10">
          {/* Brand Column */}
          <div className="col-span-2 space-y-5">
            <Link
              href="/"
              className="font-display text-[28px] tracking-tight text-black inline-block leading-none"
            >
              SHOP.CO
            </Link>
            <p className="text-sm text-black/60 leading-relaxed max-w-[260px]">
              We have clothes that suits your style and which you&apos;re proud
              to wear. From women to men.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {["X", "f", "ig", "gh"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={`Visit our ${social} page`}
                  className="w-8 h-8 rounded-full border border-black/15 bg-white flex items-center justify-center text-xs font-bold text-black hover:bg-black hover:text-white transition-colors"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="space-y-4">
              <h3 className="text-sm font-medium tracking-[0.18em] text-black uppercase">
                {col.title}
              </h3>
              <ul className="space-y-3">
                {col.links.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-sm text-black/60 hover:text-black transition-colors"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright & Payment Badges */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-black/60">
            Shop.co &copy; 2000-2026, All Rights Reserved
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            {PAYMENT_METHODS.map((method) => (
              <span
                key={method}
                className="px-3 py-1.5 rounded-md bg-white border border-black/10 text-[11px] font-semibold text-black/80 shadow-2xs"
              >
                {method}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
