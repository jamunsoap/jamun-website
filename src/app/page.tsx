import React from "react";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { HeroSection } from "@/components/home/HeroSection";
import { TrustBadges } from "@/components/home/TrustBadges";
import { BrandIntroduction } from "@/components/home/BrandIntroduction";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { BestsellersSection } from "@/components/home/BestsellersSection";
import { IngredientsShowcase } from "@/components/home/IngredientsShowcase";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import dynamic from "next/dynamic";

const DynamicBrandIntroduction = dynamic(() => import("@/components/home/BrandIntroduction").then((mod) => mod.BrandIntroduction), { ssr: true });
const DynamicWhyChooseSection = dynamic(() => import("@/components/home/WhyChooseSection").then((mod) => mod.WhyChooseSection), { ssr: true });
const DynamicBestsellersSection = dynamic(() => import("@/components/home/BestsellersSection").then((mod) => mod.BestsellersSection), { ssr: true });
const DynamicIngredientsShowcase = dynamic(() => import("@/components/home/IngredientsShowcase").then((mod) => mod.IngredientsShowcase), { ssr: true });
const DynamicTestimonialsSection = dynamic(() => import("@/components/home/TestimonialsSection").then((mod) => mod.TestimonialsSection), { ssr: true });

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Jamun Soap | Pure Antioxidant Skincare for Glowing Skin",
  description:
    "Transform your daily bath into a healing skincare ritual with Jamun Soap. 100% natural, chemical-free, and rich in natural antioxidants. Shop our premium range!",
  keywords: [
    "Jamun Soap",
    "Ayurvedic skincare",
    "antioxidant soap",
    "glowing skin soap",
    "natural skincare ritual",
    "botanical ingredients soap",
    "handcrafted natural soap India",
    "organic sandalwood soap",
    "goat milk skincare",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Jamun Soap | Pure Antioxidant Skincare for Glowing Skin",
    description: "Transform your daily bath into a healing skincare ritual with Jamun Soap. 100% natural, chemical-free, and rich in natural antioxidants.",
    url: "https://jamunsoap.com",
    siteName: "Jadui Jamun",
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=1200&h=630&auto=format&fit=crop",
        width: 1200,
        height: 630,
        alt: "Jadui Jamun Skincare Soap",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jamun Soap | Pure Antioxidant Skincare for Glowing Skin",
    description: "Transform your daily bath into a healing skincare ritual with Jamun Soap. 100% natural, chemical-free, and rich in natural antioxidants.",
    images: ["https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=1200&h=630&auto=format&fit=crop"],
  },
};

/**
 * 🍇 JAMUN SOAP — Official Home Page (/)
 * 
 * Flow:
 * 1. HeroSection (Split landing: Left content / Right visual)
 * 2. TrustBadges (Full-width Soft Lilac Mist trust banner)
 * 3. BrandIntroduction (Split about story: Left image / Right narrative + CTA)
 * 4. WhyChooseSection (5 Benefits cards grid + natural ingredients callout)
 * 5. BestsellersSection (3 Product cards grid: Single, Trio Saver, Luxury Gift Box)
 * 6. IngredientsShowcase (Glassmorphism 4-ingredient showcase)
 * 7. TestimonialsSection (Loved By Our Customers review cards)
 */
export default function Home() {
  return (
    <PageWrapper>
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trust Badges Banner */}
      <TrustBadges />

      {/* 3. Brand Introduction Section */}
      <DynamicBrandIntroduction />

      {/* 4. Why Choose Jadui Jamun Section */}
      <DynamicWhyChooseSection />

      {/* 5. Bestsellers & Pack Savers Section */}
      <DynamicBestsellersSection />

      {/* 6. Ingredients Showcase Section */}
      <DynamicIngredientsShowcase />

      {/* 7. Customer Testimonials Section */}
      <DynamicTestimonialsSection />
    </PageWrapper>
  );
}



