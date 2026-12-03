import type { CustomerReview, Product } from "@/features/catalog/types";

export interface ProductColorOption {
  name: string;
  hex: string;
}

export interface ProductDetail extends Product {
  description: string;
  images: string[];
  colors: ProductColorOption[];
  sizes: string[];
  details: string[];
  faqs: { question: string; answer: string }[];
  reviewCount: number;
  reviews: CustomerReview[];
  relatedProducts: Product[];
}
