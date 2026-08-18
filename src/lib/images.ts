/**
 * 🍇 JAMUN SOAP — Master Image Strategy & Performance Catalog
 * 🔒 STANDARD NEXT.JS IMAGE OPTIMIZATION ARCHITECTURE
 * 
 * Objectives:
 * 1. Zero Layout Shift (CLS = 0) with predefined dimensions & SVG placeholders
 * 2. Instant First Contentful Paint (FCP) and Largest Contentful Paint (LCP)
 * 3. Responsive srcset optimization via pre-defined sizes attributes
 * 4. Automatic WebP/AVIF format rendering & 1-year CDN caching
 */

import { BRAND_COLORS } from "./tokens";

/**
 * Standardized responsive 'sizes' string presets for Next.js <Image /> component.
 * Prevents mobile devices from fetching heavy desktop resolution images.
 */
export const IMAGE_PRESETS = {
  // Above-the-fold Hero Section Main Product / Banner
  hero: "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 600px",
  // Product Cards in grid / carousel
  card: "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 384px",
  // Product Detail Multi-Angle Gallery
  gallery: "(max-width: 768px) 100vw, 600px",
  // Cart & Checkout Thumbnails
  thumbnail: "(max-width: 640px) 80px, 120px",
  // User Review / Testimonial Avatars
  avatar: "48px",
  // Full-width background banners
  fullWidth: "100vw",
} as const;

export type ImagePresetKey = keyof typeof IMAGE_PRESETS;

/**
 * Generates an ultra-lightweight inline SVG Blur Data URL.
 * Renders instantly on the client with ZERO network latency while the full high-res image loads.
 */
export function generateBlurDataURL(
  color1: string = BRAND_COLORS.silkCreamCanvas,
  color2: string = BRAND_COLORS.warmSandalwood
): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${color1}"/>
        <stop offset="100%" stop-color="${color2}"/>
      </linearGradient>
    </defs>
    <rect width="40" height="40" fill="url(#g)"/>
  </svg>`;
  
  // Convert SVG to Base64 Data URI
  const base64 = typeof window === "undefined"
    ? Buffer.from(svg).toString("base64")
    : btoa(svg);
    
  return `data:image/svg+xml;base64,${base64}`;
}

/**
 * Pre-computed brand-specific Blur Data URLs for instant paint
 */
export const BRAND_BLUR_URLS = {
  creamSand: generateBlurDataURL(BRAND_COLORS.silkCreamCanvas, BRAND_COLORS.warmSandalwood),
  royalBerry: generateBlurDataURL(BRAND_COLORS.jamunRoyal, BRAND_COLORS.jamunBerry),
  softLilac: generateBlurDataURL(BRAND_COLORS.softLilacMist, BRAND_COLORS.jamunLilac),
  mulberryRose: generateBlurDataURL(BRAND_COLORS.nudeMulberryRose, BRAND_COLORS.silkCreamCanvas),
} as const;

/**
 * Fallback SVG Data URL displayed if an image fails to fetch over the network
 */
export const FALLBACK_IMAGE_DATA_URL = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400" fill="none"><rect width="400" height="400" fill="%23F3EBF5"/><circle cx="200" cy="180" r="60" fill="%23D0B1D4"/><path d="M120 280C120 240 160 220 200 220C240 220 280 240 280 280" stroke="%23391959" stroke-width="8" stroke-linecap="round"/><text x="50%" y="340" text-anchor="middle" fill="%23391959" font-family="sans-serif" font-size="16" font-weight="600">Jamun Soap</text></svg>`;

/**
 * Master Registry of Brand Image Assets with full dimensions, SEO alt text, & priorities
 */
export const IMAGE_ASSETS = {
  // Hero Main Visual
  heroBanner: {
    src: "https://images.unsplash.com/photo-1608248597560-84145952b1b3?q=80&w=1200&auto=format&fit=crop",
    alt: "Jamun Soap — Pure Ayurvedic Organic Antioxidant Bar",
    width: 1200,
    height: 1200,
    aspectRatio: "1/1",
    priority: true, // LCP Optimization: fetch priority high
    preset: IMAGE_PRESETS.hero,
    blurDataURL: BRAND_BLUR_URLS.creamSand,
  },

  // Products
  productSingleBar: {
    src: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop",
    alt: "Jamun Soap Single Bar - 125g Pure Herbal Skin Detox",
    width: 800,
    height: 800,
    aspectRatio: "1/1",
    priority: true,
    preset: IMAGE_PRESETS.card,
    blurDataURL: BRAND_BLUR_URLS.royalBerry,
  },

  productTrioPack: {
    src: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop",
    alt: "Jamun Soap Trio Saver Pack - 3 x 125g Bars",
    width: 800,
    height: 800,
    aspectRatio: "1/1",
    priority: false,
    preset: IMAGE_PRESETS.card,
    blurDataURL: BRAND_BLUR_URLS.softLilac,
  },

  productGiftBox: {
    src: "https://images.unsplash.com/photo-1547793548-7a0e7dfdb24f?q=80&w=800&auto=format&fit=crop",
    alt: "Jamun Soap Royal Heritage Gift Set with Natural Loofah",
    width: 800,
    height: 800,
    aspectRatio: "1/1",
    priority: false,
    preset: IMAGE_PRESETS.card,
    blurDataURL: BRAND_BLUR_URLS.mulberryRose,
  },

  // About Page / Brand Story
  aboutStory: {
    src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=1000&auto=format&fit=crop",
    alt: "Handcrafted Herbal Ayurvedic Jamun Extraction Process",
    width: 1000,
    height: 750,
    aspectRatio: "4/3",
    priority: false,
    preset: IMAGE_PRESETS.gallery,
    blurDataURL: BRAND_BLUR_URLS.creamSand,
  },

  // Botanical Leaf Watermark / Seal
  naturalSeal: {
    src: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=600&auto=format&fit=crop",
    alt: "100% Natural Ayurvedic Seal",
    width: 600,
    height: 600,
    aspectRatio: "1/1",
    priority: false,
    preset: IMAGE_PRESETS.thumbnail,
    blurDataURL: BRAND_BLUR_URLS.softLilac,
  },
  // Contact Page Lifestyle
  contactLifestyle: {
    src: "https://images.unsplash.com/photo-1556228578-8c89e6adf883?q=80&w=1200&auto=format&fit=crop",
    alt: "Jamun Soap Natural Botanical Skincare Lifestyle",
    width: 1200,
    height: 700,
    aspectRatio: "16/9",
    priority: false,
    preset: IMAGE_PRESETS.fullWidth,
    blurDataURL: BRAND_BLUR_URLS.creamSand,
  },

  // Ingredients Showcase Catalog
  ingredients: {
    jamun: {
      src: "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?q=80&w=600&auto=format&fit=crop",
      alt: "Rich Jamun Berry Fruit Extract - Ellagic Acid & Antioxidants",
      width: 600,
      height: 450,
      aspectRatio: "4/3",
      preset: IMAGE_PRESETS.card,
      blurDataURL: BRAND_BLUR_URLS.royalBerry,
    },
    sandalwood: {
      src: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?q=80&w=600&auto=format&fit=crop",
      alt: "Pure Ayurvedic Chandan Sandalwood Essential Oil",
      width: 600,
      height: 450,
      aspectRatio: "4/3",
      preset: IMAGE_PRESETS.card,
      blurDataURL: BRAND_BLUR_URLS.creamSand,
    },
    goatMilk: {
      src: "https://images.unsplash.com/photo-1550583724-b2692b85b150?q=80&w=600&auto=format&fit=crop",
      alt: "Gentle Goat Milk Moisture & Lactic Acid",
      width: 600,
      height: 450,
      aspectRatio: "4/3",
      preset: IMAGE_PRESETS.card,
      blurDataURL: BRAND_BLUR_URLS.softLilac,
    },
    rice: {
      src: "https://images.unsplash.com/photo-1586201375761-83865001e31c?q=80&w=600&auto=format&fit=crop",
      alt: "Natural Organic Rice Grains Skincare Radiance",
      width: 600,
      height: 450,
      aspectRatio: "4/3",
      preset: IMAGE_PRESETS.card,
      blurDataURL: BRAND_BLUR_URLS.mulberryRose,
    },
  },
} as const;

/**
 * Strategy Guide / Helper function to validate if an image should be preloaded
 */
export function getFetchPriority(isAboveTheFold: boolean): "high" | "low" | "auto" {
  return isAboveTheFold ? "high" : "low";
}
