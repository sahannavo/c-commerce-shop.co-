"use client";

import { usePathname } from "next/navigation";
import { PromoBanner } from "./PromoBanner";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { AuthModalProvider } from "@/features/auth/context/AuthModalContext";
import { AuthModal } from "@/features/auth/components/AuthModal";

const AUTH_ROUTES = ["/login", "/signup", "/forgot-password"];

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = AUTH_ROUTES.some((route) => pathname.startsWith(route));

  return (
    <AuthModalProvider>
      <div className="min-h-screen flex flex-col">
        {!isAuthPage && <PromoBanner />}
        {!isAuthPage && <Navbar />}
        <main className="flex-1">{children}</main>
        {!isAuthPage && <Footer />}
      </div>
      <AuthModal />
    </AuthModalProvider>
  );
}
