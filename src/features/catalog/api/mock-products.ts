import type { CustomerReview, Product } from "../types";

export const NEW_ARRIVALS: Product[] = [
  {
    id: "prod-1",
    slug: "t-shirt-with-tape-details",
    title: "T-shirt with Tape Details",
    price: 120,
    rating: 4.5,
    imageUrl: "/images/products/t-shirt-tape-details.png",
    category: "t-shirts",
    dressStyle: "casual",
  },
  {
    id: "prod-2",
    slug: "skinny-fit-jeans",
    title: "Skinny Fit Jeans",
    price: 240,
    originalPrice: 260,
    discountPercent: 20,
    rating: 3.5,
    imageUrl: "/images/products/skinny-fit-jeans.png",
    category: "jeans",
    dressStyle: "casual",
  },
  {
    id: "prod-3",
    slug: "checkered-shirt",
    title: "Checkered Shirt",
    price: 180,
    rating: 4.5,
    imageUrl: "/images/products/checkered-shirt.png",
    category: "shirts",
    dressStyle: "casual",
  },
  {
    id: "prod-4",
    slug: "sleeve-striped-t-shirt",
    title: "Sleeve Striped T-shirt",
    price: 130,
    originalPrice: 160,
    discountPercent: 30,
    rating: 4.5,
    imageUrl: "/images/products/sleeve-striped-t-shirt.png",
    category: "t-shirts",
    dressStyle: "casual",
  },
];

export const TOP_SELLING: Product[] = [
  {
    id: "prod-5",
    slug: "vertical-striped-shirt",
    title: "Vertical Striped Shirt",
    price: 212,
    originalPrice: 232,
    discountPercent: 20,
    rating: 5.0,
    imageUrl: "/images/products/vertical-striped-shirt.png",
    category: "shirts",
    dressStyle: "formal",
  },
  {
    id: "prod-6",
    slug: "courage-graphic-t-shirt",
    title: "Courage Graphic T-shirt",
    price: 145,
    rating: 4.0,
    imageUrl: "/images/products/courage-graphic-t-shirt.png",
    category: "t-shirts",
    dressStyle: "casual",
  },
  {
    id: "prod-7",
    slug: "loose-fit-bermuda-shorts",
    title: "Loose Fit Bermuda Shorts",
    price: 80,
    rating: 3.0,
    imageUrl: "/images/products/loose-fit-bermuda-shorts.png",
    category: "shorts",
    dressStyle: "casual",
  },
  {
    id: "prod-8",
    slug: "faded-skinny-jeans",
    title: "Faded Skinny Jeans",
    price: 210,
    rating: 4.5,
    imageUrl: "/images/products/faded-skinny-jeans.png",
    category: "jeans",
    dressStyle: "casual",
  },
];

export const HAPPY_CUSTOMERS: CustomerReview[] = [
  {
    id: "rev-1",
    author: "Sarah M.",
    verified: true,
    rating: 5,
    comment:
      "I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.",
  },
  {
    id: "rev-2",
    author: "Alex K.",
    verified: true,
    rating: 5,
    comment:
      "Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.",
  },
  {
    id: "rev-3",
    author: "James L.",
    verified: true,
    rating: 5,
    comment:
      "As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.",
  },
  {
    id: "rev-4",
    author: "Mooen H.",
    verified: true,
    rating: 5,
    comment:
      "The fabric quality and attention to detail on every garment is outstanding. Fast shipping and effortless sizing make Shop.co my go-to store for wardrobe refreshes.",
  },
];
