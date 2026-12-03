import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { CATALOG_PRODUCTS } from "@/features/catalog/api/mock-products";
import { CatalogView } from "@/features/catalog/components/CatalogView";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const label = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-8">
      <div className="border-t border-black/10" />

      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label }]} />

      <CatalogView title={label} products={CATALOG_PRODUCTS} />
    </div>
  );
}
