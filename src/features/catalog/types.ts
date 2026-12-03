export interface Product {
  id: string;
  slug: string;
  title: string;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  imageUrl: string;
  category: string;
  dressStyle: "casual" | "formal" | "party" | "gym";
}

export interface CustomerReview {
  id: string;
  author: string;
  verified: boolean;
  rating: number;
  comment: string;
  postedAt?: string;
}
