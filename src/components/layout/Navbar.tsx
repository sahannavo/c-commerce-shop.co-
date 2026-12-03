"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ChevronDown,
  Menu,
  Search,
  ShoppingCart,
  UserCircle2,
  X,
} from "lucide-react";
import { useAuthModal } from "@/features/auth/context/AuthModalContext";
import { useCartStore } from "@/features/cart/store/cart-store";

const NAV_LINKS = [
  { label: "On Sale", href: "/shop?onSale=true" },
  { label: "New Arrivals", href: "/shop?sort=newest" },
  { label: "Brands", href: "/shop#brands" },
];

const SHOP_CATEGORIES = [
  { label: "Casual", href: "/shop/casual" },
  { label: "Formal", href: "/shop/formal" },
  { label: "Party", href: "/shop/party" },
  { label: "Gym", href: "/shop/gym" },
];

export function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [userRole, setUserRole] = useState<"CUSTOMER" | "SELLER" | null>(null);
  const { openAuthModal } = useAuthModal();
  const { totalCount } = useCartStore();

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        setIsSignedIn(Boolean(data?.user));
        setUserRole(data?.user?.role ?? null);
      })
      .catch(() => {
        setIsSignedIn(false);
        setUserRole(null);
      });
  }, [pathname]);

  const handleAccountClick = () => {
    if (isSignedIn) {
      router.push("/profile");
    } else {
      openAuthModal("login");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-black/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-10">
        {/* Left: Mobile Menu + Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="md:hidden p-1.5 -ml-1.5 text-black cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>

          <Link
            href="/"
            className="font-display text-2xl sm:text-[28px] tracking-tight text-black leading-none"
          >
            SHOP.CO
          </Link>
        </div>

        {/* Center: Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-6 text-[15px] text-black shrink-0">
          <div
            className="relative"
            onMouseEnter={() => setShopDropdownOpen(true)}
            onMouseLeave={() => setShopDropdownOpen(false)}
          >
            <button
              type="button"
              onClick={() => setShopDropdownOpen((prev) => !prev)}
              className="flex items-center gap-1 hover:text-black/70 transition-colors py-2 cursor-pointer"
            >
              <span>Shop</span>
              <ChevronDown className="w-4 h-4" />
            </button>

            {shopDropdownOpen && (
              <div className="absolute left-0 top-full w-44 bg-white border border-black/10 rounded-xl shadow-lg py-2 z-50">
                <Link
                  href="/shop"
                  className="block px-4 py-2 text-sm hover:bg-surface-muted transition-colors font-medium"
                >
                  All Products
                </Link>
                {SHOP_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    className="block px-4 py-2 text-sm text-black/80 hover:bg-surface-muted hover:text-black transition-colors"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="hover:text-black/70 transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Search Bar (Desktop) */}
        <form
          action="/shop"
          method="GET"
          className="hidden lg:flex items-center flex-1 max-w-xl bg-surface-muted rounded-full px-4 py-2.5 gap-3 focus-within:ring-2 focus-within:ring-black/15 transition-shadow"
        >
          <Search className="w-5 h-5 text-black/40 shrink-0" />
          <input
            type="search"
            name="q"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for products..."
            className="w-full bg-transparent text-sm text-black placeholder:text-black/40 focus:outline-none"
          />
        </form>

        {/* Right Icons */}
        <div className="flex items-center gap-3 sm:gap-4 shrink-0">
          <Link
            href="/shop"
            aria-label="Search products"
            className="lg:hidden p-1 text-black hover:text-black/70 transition-colors"
          >
            <Search className="w-5 h-5" />
          </Link>
          {userRole !== "SELLER" && (
            <Link
              href="/cart"
              aria-label="Shopping cart"
              className="relative p-1 text-black hover:text-black/70 transition-colors"
            >
              <ShoppingCart className="w-5 h-5 sm:w-6 sm:h-6" />
              {totalCount > 0 && (
                <span className="absolute -top-1 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-black text-white text-[10px] font-bold flex items-center justify-center">
                  {totalCount}
                </span>
              )}
            </Link>
          )}
          <button
            type="button"
            onClick={handleAccountClick}
            aria-label="User account"
            className="p-1 text-black hover:text-black/70 transition-colors cursor-pointer"
          >
            <UserCircle2 className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-black/10 bg-white px-4 py-4 space-y-3">
          <form
            action="/shop"
            method="GET"
            className="flex items-center bg-surface-muted rounded-full px-4 py-2.5 gap-2.5"
          >
            <Search className="w-4 h-4 text-black/40" />
            <input
              type="search"
              name="q"
              placeholder="Search for products..."
              className="w-full bg-transparent text-sm focus:outline-none"
            />
          </form>
          <div className="flex flex-col space-y-2 pt-1">
            <Link
              href="/shop"
              onClick={() => setMobileMenuOpen(false)}
              className="py-1.5 font-medium"
            >
              Shop All
            </Link>
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-black/80"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
