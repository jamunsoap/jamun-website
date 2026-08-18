export interface PackOption {
  id: string;
  name: string; // e.g., "Single Bar", "Pack of 3 (Trio Saver)", "Luxury Gift Box"
  quantity: number; // e.g., 1, 3, 5
  price: number; // e.g., 299
  originalPrice: number; // e.g., 399
  discountPercentage: number; // e.g., 25
  isBestseller?: boolean;
  isPopular?: boolean;
}

export interface ProductIngredient {
  id: string;
  name: string; // e.g., "Jamun Extract", "Sandalwood", "Goat Milk", "Rice Water"
  description: string;
  iconName?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  rating: number; // 1-5
  date: string;
  title: string;
  comment: string;
  verifiedBuyer: boolean;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  tagline: string;
  description: string;
  rating: number;
  reviewCount: number;
  badgeText?: string;
  inStock: boolean;
  images: string[];
  packOptions: PackOption[];
  ingredients: ProductIngredient[];
  usageInstructions: string[];
  reviews: ProductReview[];
  features: string[];
}
