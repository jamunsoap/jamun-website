import { Product } from "@/types/product";
import { fetchApi } from "./apiClient";

export const MOCK_JAMUN_PRODUCT: Product = {
  id: "prod-jamun-01",
  slug: "jadui-jamun-soap",
  title: "Jadui Jamun Soap",
  subtitle: "NATURAL BOTANICAL SOAP",
  tagline: "Experience Natural Freshness Everyday",
  description:
    "A refreshing handcrafted soap enriched with Jamun, Sandalwood, Goat Milk and Rice for naturally fresh and healthy-looking skin.",
  rating: 4.9,
  reviewCount: 124,
  badgeText: "Save 25%",
  inStock: true,
  images: [
    "/images/front-box-all.png",
    "/images/box-with-soap.png",
    "/images/only-soap.png",
    "/images/open-box-soap.png",
    "/images/why-jadui-jamun.png",
  ],
  packOptions: [
    {
      id: "pack-1",
      name: "Pack of 1",
      quantity: 1,
      price: 199,
      originalPrice: 249,
      discountPercentage: 20,
      isPopular: false,
    },
    {
      id: "pack-2",
      name: "Pack of 2",
      quantity: 2,
      price: 349,
      originalPrice: 498,
      discountPercentage: 30,
      isPopular: true,
    },
    {
      id: "pack-3",
      name: "Pack of 3",
      quantity: 3,
      price: 449,
      originalPrice: 747,
      discountPercentage: 40,
      isPopular: true,
    },
  ],
  ingredients: [
    {
      id: "ing-1",
      name: "Jamun",
      description: "Rich in Ellagic acid & Vitamin C for oil balance and antioxidant healing.",
    },
    {
      id: "ing-2",
      name: "Sandalwood",
      description: "Traditionally valued for its cooling, soothing, and anti-inflammatory fragrance.",
    },
    {
      id: "ing-3",
      name: "Goat Milk",
      description: "Nourishes the skin barrier, keeping it moisturized and highly soft.",
    },
    {
      id: "ing-4",
      name: "Rice",
      description: "Natural, ultra-fine polishing scrub for smooth-looking skin.",
    },
  ],
  usageInstructions: [
    "Wet the Jadui Jamun Soap bar and your skin with water.",
    "Lather up the soap in your hands and massage gently on your face or body in circular motions.",
    "Rinse thoroughly with clean water and pat dry for a fresh feeling.",
    "Rinse and Enjoy Freshness",
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Riya S.",
      rating: 5,
      date: "2026-08-01",
      title: "Amazing",
      comment: "The fragrance is amazing and the soap feels very refreshing.",
      verifiedBuyer: true,
    },
  ],
  features: [
    "Suitable for all skin types",
    "Dermatologically tested",
    "Deep cleansing",
    "Refreshing fragrance",
    "Chemical-free formulation",
  ],
};

function mapBackendProduct(backendProduct: any): Product {
  if (!backendProduct) return MOCK_JAMUN_PRODUCT;

  // Map ingredients and benefits
  const mappedIngredients = Array.isArray(backendProduct.ingredients)
    ? backendProduct.ingredients.map((ing: any, idx: number) => ({
        id: `ing-${idx + 1}`,
        name: typeof ing === "string" ? ing : ing.name || "",
        description: typeof ing === "string" ? "Natural active ingredient." : ing.description || "",
      }))
    : MOCK_JAMUN_PRODUCT.ingredients;

  const mappedReviews = Array.isArray(backendProduct.reviews)
    ? backendProduct.reviews.map((rev: any) => ({
        id: String(rev.id),
        author: rev.user_name || "Anonymous",
        rating: Number(rev.rating),
        date: rev.created_at || "recently",
        title: "",
        comment: rev.comment || "",
        verifiedBuyer: true,
      }))
    : [];

  const price = Number(backendProduct.final_price || backendProduct.price || 299);
  const originalPrice = Number(backendProduct.price || 399);
  const discountPercent =
    originalPrice > price ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0;

  const packOptions = [
    {
      id: "pack-1",
      name: "Pack of 1",
      quantity: 1,
      price: price,
      originalPrice: originalPrice,
      discountPercentage: discountPercent,
      isPopular: false,
    },
    {
      id: "pack-2",
      name: "Pack of 2",
      quantity: 2,
      price: Math.round(price * 2 * 0.88), // 12% extra discount for duo (e.g. 199 * 2 * 0.88 = 350)
      originalPrice: originalPrice * 2,
      discountPercentage: Math.round(
        ((originalPrice * 2 - Math.round(price * 2 * 0.88)) / (originalPrice * 2)) * 100
      ),
      isPopular: true,
    },
    {
      id: "pack-3",
      name: "Pack of 3",
      quantity: 3,
      price: Math.round(price * 3 * 0.75), // 25% extra discount for trio (e.g. 199 * 3 * 0.75 = 448 ~ 449)
      originalPrice: originalPrice * 3,
      discountPercentage: Math.round(
        ((originalPrice * 3 - Math.round(price * 3 * 0.75)) / (originalPrice * 3)) * 100
      ),
      isPopular: true,
    },
  ];

  return {
    id: String(backendProduct.id),
    slug: backendProduct.slug || "jadui-jamun-soap",
    title: backendProduct.name || "Jadui Jamun Soap",
    subtitle: backendProduct.short_description || "NATURAL BOTANICAL SOAP",
    tagline: backendProduct.short_description || "Experience Natural Freshness Everyday",
    description: backendProduct.description || "",
    rating: Number(backendProduct.average_rating || 4.9),
    reviewCount: Number(backendProduct.reviews_count || 0),
    badgeText: discountPercent > 0 ? `Save ${discountPercent}%` : undefined,
    inStock: Boolean(backendProduct.stock > 0),
    images:
      Array.isArray(backendProduct.images) && backendProduct.images.length > 0
        ? backendProduct.images
        : MOCK_JAMUN_PRODUCT.images,
    packOptions: packOptions,
    ingredients: mappedIngredients,
    usageInstructions: MOCK_JAMUN_PRODUCT.usageInstructions,
    reviews: mappedReviews,
    features: Array.isArray(backendProduct.benefits)
      ? backendProduct.benefits
      : MOCK_JAMUN_PRODUCT.features,
  };
}

export const productService = {
  async getFeaturedProduct(): Promise<Product> {
    const res = await fetchApi<{ data: any[] } | any[]>("/products/featured");
    if (res.success && res.data) {
      const data = res.data;
      const array = Array.isArray(data) ? data : (data as any).data || [];
      if (array.length > 0) {
        return mapBackendProduct(array[0]);
      }
    }
    return MOCK_JAMUN_PRODUCT;
  },

  async getProductBySlug(slug: string): Promise<Product> {
    const res = await fetchApi<{ data: any } | any>(`/products/${slug}`);
    if (res.success && res.data) {
      const data = res.data;
      const productObj = data.data ? data.data : data;
      return mapBackendProduct(productObj);
    }
    return MOCK_JAMUN_PRODUCT;
  },

  async getAllProducts(): Promise<Product[]> {
    const res = await fetchApi<{ data: any[] } | any[]>("/products");
    if (res.success && res.data) {
      const data = res.data;
      const array = Array.isArray(data) ? data : (data as any).data || [];
      return array.map((item: any) => mapBackendProduct(item));
    }
    return [MOCK_JAMUN_PRODUCT];
  },
};
