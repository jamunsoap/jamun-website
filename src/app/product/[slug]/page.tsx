import React from 'react';
import type { Metadata } from 'next';
import {
  ProductGallery,
  ProductInformation,
  ProductStory,
  DetailedBenefits,
  IngredientStory,
  HowToUse,
  ProductAccordion,
  ReviewsSection,
  CustomerQA,
  MobileStickyCTA
} from '@/components/product';
import dynamic from "next/dynamic";

const DynamicDetailedBenefits = dynamic(() => import("@/components/product").then((mod) => mod.DetailedBenefits), { ssr: true });
const DynamicIngredientStory = dynamic(() => import("@/components/product").then((mod) => mod.IngredientStory), { ssr: true });
const DynamicHowToUse = dynamic(() => import("@/components/product").then((mod) => mod.HowToUse), { ssr: true });
const DynamicProductAccordion = dynamic(() => import("@/components/product").then((mod) => mod.ProductAccordion), { ssr: true });
const DynamicReviewsSection = dynamic(() => import("@/components/product").then((mod) => mod.ReviewsSection), { ssr: true });
const DynamicCustomerQA = dynamic(() => import("@/components/product").then((mod) => mod.CustomerQA), { ssr: true });

export const metadata: Metadata = {
  title: 'Jadui Jamun Natural Clarifying Soap | Premium Skincare',
  description: 'Experience Jadui Jamun Soap. Rich in natural antioxidants, sandalwood oil, and nourishing goat milk. Cleanse and heal your skin for ₹299. Shop now!',
  keywords: ['buy Jadui Jamun soap', 'natural clarifying soap', 'organic soap ingredients', 'how to use natural soap', 'skin healing soap reviews'],
  alternates: {
    canonical: '/product/jadui-jamun-soap',
  },
  openGraph: {
    title: 'Jadui Jamun Natural Clarifying Soap | Premium Skincare',
    description: 'Experience Jadui Jamun Soap. Rich in natural antioxidants, sandalwood oil, and nourishing goat milk. Cleanse and heal your skin for ₹299. Shop now!',
    url: 'https://jamunsoap.com/product/jadui-jamun-soap',
    siteName: 'Jadui Jamun',
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=1200&h=630&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: 'Jadui Jamun Skincare Soap Bar',
      }
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jadui Jamun Natural Clarifying Soap | Premium Skincare',
    description: 'Experience Jadui Jamun Soap. Rich in natural antioxidants, sandalwood oil, and nourishing goat milk. Cleanse and heal your skin for ₹299. Shop now!',
    images: ['https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=1200&h=630&auto=format&fit=crop'],
  },
};

export default function ProductPage() {
  return (
    <main className="min-h-screen bg-[var(--silk-cream-canvas)] pb-24 md:pb-0">
      {/* Container spacing based on spec */}
      <div className="mx-auto max-w-[1440px] px-5 xl:px-[80px] 2xl:px-[100px] min-[1920px]:px-[140px] pt-8 md:pt-12">
        
        {/* Main Product Area (Hero Layout) */}
        <section className="flex flex-col md:flex-row gap-8 lg:gap-12 relative mb-[80px]">
          {/* Left Side: Sticky Product Gallery (45% width on desktop) */}
          <div className="w-full md:w-[45%] md:sticky md:top-[120px] self-start">
            <ProductGallery />
          </div>
          
          {/* Right Side: Scrollable Product Information (55% width on desktop) */}
          <div className="w-full md:w-[55%]">
            <ProductInformation />
          </div>
        </section>
        
        {/* Product Story */}
        <section className="mb-[80px]">
          <ProductStory />
        </section>
        
        {/* Detailed Benefits */}
        <section className="mb-[80px]">
          <DynamicDetailedBenefits />
        </section>
        
        {/* Ingredient Story */}
        <section className="mb-[80px]">
          <DynamicIngredientStory />
        </section>
        
        {/* How To Use */}
        <section className="mb-[80px]">
          <DynamicHowToUse />
        </section>
        
        {/* Product Accordion */}
        <section className="mb-[80px]">
          <DynamicProductAccordion />
        </section>
        
        {/* Reviews Section */}
        <section className="mb-[80px]">
          <DynamicReviewsSection />
        </section>
        
        {/* Customer Q&A */}
        <section className="mb-[80px]">
          <DynamicCustomerQA />
        </section>
        
      </div>

      {/* JSON-LD Structured Data Schema for SEO compliance */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Product",
              "name": "Jadui Jamun Soap",
              "image": [
                "https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?q=80&w=800&auto=format&fit=crop"
              ],
              "description": "A refreshing skincare bar crafted with Jamun, Sandalwood, Goat Milk and Rice for naturally fresh and healthy-looking skin.",
              "brand": {
                "@type": "Brand",
                "name": "Jadui Jamun"
              },
              "offers": {
                "@type": "Offer",
                "priceCurrency": "INR",
                "price": "299",
                "availability": "https://schema.org/InStock",
                "url": "https://jamunsoap.com/product/jadui-jamun-soap"
              },
              "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": "4.9",
                "reviewCount": "124"
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "Is it suitable for sensitive skin?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, Jadui Jamun is crafted with natural ingredients and goat milk which are gentle on all skin types."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How long does one soap last?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Depending on usage, one bar typically lasts for 3-4 weeks for a single person."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is COD available?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, Cash on Delivery is available across all major pincodes in India."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Do you ship across India?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes, we deliver pan-India with estimated delivery times between 3-7 business days."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How can I track my order?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "You will receive a tracking link via SMS and email once your order is dispatched."
                  }
                }
              ]
            }
          ])
        }}
      />
      
      {/* Mobile Sticky CTA */}
      <MobileStickyCTA />
    </main>
  );
}
