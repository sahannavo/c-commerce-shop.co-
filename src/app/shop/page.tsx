import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { fetchProducts } from "@/features/catalog/api/products-api";
import { CatalogView } from "@/features/catalog/components/CatalogView";

export const dynamic = "force-dynamic";

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const title = q ? `Results for "${q}"` : "Casual";
  const products = await fetchProducts({ size: 50 });

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 pb-8">
      <div className="border-t border-black/10" />

      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: q ? "Search" : "Casual" }]}
      />

      <CatalogView
        title={title}
        products={products}
        initialQuery={q ?? ""}
      />
    </div>
  );
}
