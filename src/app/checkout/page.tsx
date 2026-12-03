import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { TextReveal } from "@/components/ui/TextReveal";
import { CheckoutView } from "@/features/checkout/components/CheckoutView";

export default function CheckoutPage() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-8">
      <div className="border-t border-black/10" />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />

      <TextReveal
        as="h1"
        text="CHECKOUT"
        staggerMs={70}
        className="font-display text-3xl sm:text-[40px] text-black uppercase mb-6 sm:mb-8"
      />

      <CheckoutView />
    </div>
  );
}
