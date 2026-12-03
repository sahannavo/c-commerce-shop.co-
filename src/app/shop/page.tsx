import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CATALOG_PRODUCTS } from "@/features/catalog/api/mock-products";
import { CatalogView } from "@/features/catalog/components/CatalogView";

export default function ShopPage() {
  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-8">
      <div className="border-t border-black/10" />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Casual" }]}
      />

      <CatalogView title="Casual" products={CATALOG_PRODUCTS} />
    </div>
  );
}
