import type { ProductDetail } from "../types";

export const ONE_LIFE_PRODUCT: ProductDetail = {
  id: "prod-one-life",
  slug: "one-life-graphic-t-shirt",
  title: "ONE LIFE GRAPHIC T-SHIRT",
  price: 260,
  originalPrice: 300,
  discountPercent: 40,
  rating: 4.5,
  imageUrl: "/images/products/one-life-front.png",
  category: "t-shirts",
  dressStyle: "casual",
  description:
    "This graphic t-shirt which is perfect for any occasion. Crafted from a soft and breathable fabric, it offers superior comfort and style.",
  images: [
    "/images/products/one-life-thumb-1.png",
    "/images/products/one-life-back.png",
    "/images/products/one-life-model.png",
  ],
  colors: [
    { name: "Olive", hex: "#4F4631" },
    { name: "Forest", hex: "#314F4A" },
    { name: "Navy", hex: "#31344F" },
  ],
  sizes: ["Small", "Medium", "Large", "X-Large"],
  details: [
    "100% combed ring-spun cotton (220 GSM)",
    "Relaxed drop-shoulder streetwear fit",
    "High-density screen-printed front & back graphics",
    "Pre-shrunk and enzyme-washed for lasting softness",
    "Machine wash cold, tumble dry low",
  ],
  faqs: [
    {
      question: "How does the sizing run?",
      answer:
        "It has a relaxed, slightly oversized fit. If you prefer a closer fit, we recommend sizing down.",
    },
    {
      question: "Will the graphic crack or fade after washing?",
      answer:
        "No—we use cured water-based plastisol ink. Wash inside-out in cold water for best longevity.",
    },
    {
      question: "What is your return & exchange policy?",
      answer:
        "Free 30-day returns and size exchanges on all unworn items with tags attached.",
    },
  ],
  reviewCount: 451,
  reviews: [
    {
      id: "p-rev-1",
      author: "Samantha D.",
      verified: true,
      rating: 4.5,
      comment:
        "I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable. As a fellow designer, I appreciate the attention to detail. It's become my favorite go-to shirt.",
      postedAt: "Posted on August 14, 2023",
    },
    {
      id: "p-rev-2",
      author: "Alex M.",
      verified: true,
      rating: 4,
      comment:
        "The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch. Being a UI/UX designer myself, I'm quite picky about aesthetics, and this t-shirt definitely gets a thumbs up from me.",
      postedAt: "Posted on August 15, 2023",
    },
    {
      id: "p-rev-3",
      author: "Ethan R.",
      verified: true,
      rating: 3.5,
      comment:
        "This t-shirt is a must-have for anyone who appreciates good design. The minimalistic yet stylish pattern caught my eye, and the fit is perfect. I can see the designer's touch in every aspect of this shirt.",
      postedAt: "Posted on August 16, 2023",
    },
    {
      id: "p-rev-4",
      author: "Olivia P.",
      verified: true,
      rating: 4,
      comment:
        "As a UI/UX enthusiast, I value simplicity and functionality. This t-shirt not only represents those principles but also feels great to wear. It's evident that the designer poured their creativity into making this t-shirt stand out.",
      postedAt: "Posted on August 17, 2023",
    },
    {
      id: "p-rev-5",
      author: "Liam K.",
      verified: true,
      rating: 4,
      comment:
        "This t-shirt is a fusion of comfort and creativity. The fabric is soft, and the design speaks volumes about the designer's skill. It's like wearing a piece of art that reflects my passion for both design and fashion.",
      postedAt: "Posted on August 18, 2023",
    },
    {
      id: "p-rev-6",
      author: "Ava H.",
      verified: true,
      rating: 4.5,
      comment:
        "I'm not just wearing a t-shirt; I'm wearing a piece of design philosophy. The intricate details and thoughtful layout of the design make this shirt a conversation starter.",
      postedAt: "Posted on August 19, 2023",
    },
  ],
  relatedProducts: [
    {
      id: "rel-1",
      slug: "polo-with-contrast-trims",
      title: "Polo with Contrast Trims",
      price: 212,
      originalPrice: 242,
      discountPercent: 20,
      rating: 4.0,
      imageUrl: "/images/products/polo-contrast-trims.png",
      category: "shirts",
      dressStyle: "casual",
    },
    {
      id: "rel-2",
      slug: "gradient-graphic-t-shirt",
      title: "Gradient Graphic T-shirt",
      price: 145,
      rating: 3.5,
      imageUrl: "/images/products/gradient-graphic-t-shirt.png",
      category: "t-shirts",
      dressStyle: "casual",
    },
    {
      id: "rel-3",
      slug: "polo-with-tipping-details",
      title: "Polo with Tipping Details",
      price: 180,
      rating: 4.5,
      imageUrl: "/images/products/polo-tipping-details.png",
      category: "shirts",
      dressStyle: "casual",
    },
    {
      id: "rel-4",
      slug: "black-striped-t-shirt",
      title: "Black Striped T-shirt",
      price: 120,
      originalPrice: 150,
      discountPercent: 30,
      rating: 5.0,
      imageUrl: "/images/products/black-striped-t-shirt.png",
      category: "t-shirts",
      dressStyle: "casual",
    },
  ],
};
