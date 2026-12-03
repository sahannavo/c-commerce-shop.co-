import { apiFetch } from "@/lib/api-client";
import type { Product } from "../types";
import { CATALOG_PRODUCTS } from "./mock-products";

interface SpringPage<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  number: number;
}

export async function fetchProducts(params?: {
  category?: string;
  dressStyle?: string;
  minPrice?: number;
  maxPrice?: number;
  q?: string;
  sort?: string;
  page?: number;
  size?: number;
}): Promise<Product[]> {
  try {
    const query = new URLSearchParams();
    if (params?.category) query.set("category", params.category);
    if (params?.dressStyle) query.set("dressStyle", params.dressStyle);
    if (params?.minPrice !== undefined)
      query.set("minPrice", String(params.minPrice));
    if (params?.maxPrice !== undefined)
      query.set("maxPrice", String(params.maxPrice));
    if (params?.q) query.set("q", params.q);
    if (params?.sort) query.set("sort", params.sort);
    if (params?.page !== undefined) query.set("page", String(params.page));
    if (params?.size !== undefined) query.set("size", String(params.size));

    const data = await apiFetch<SpringPage<Product>>(
      `/products?${query.toString()}`,
      { cache: "no-store" }
    );
    return data.content;
  } catch {
    return CATALOG_PRODUCTS;
  }
}

export async function fetchProductBySlug(slug: string): Promise<Product | null> {
  try {
    return await apiFetch<Product>(`/products/${slug}`, { revalidate: 60 });
  } catch {
    return CATALOG_PRODUCTS.find((p) => p.slug === slug) ?? null;
  }
}
