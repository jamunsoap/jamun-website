"use client";

import React, { useState } from "react";
import { Section, SectionHeader } from "@/components/layout";

export interface TestimonialItem {
  id: string;
  rating: number;
  review: string;
  author: string;
  initials: string;
  targetTag: string;
  verified: boolean;
  source?: string;
}

export const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: "review-1",
    rating: 5,
    review: "The sandalwood and Jamun fragrance is profoundly grounding. It lathers into a dense, creamy micro-foam that rinses impeccably without drying my skin.",
    author: "Riya S.",
    initials: "RS",
    targetTag: "Daily Ritual",
    verified: true,
    source: "Verified Buyer",
  },
  {
    id: "review-2",
    rating: 5,
    review: "After two weeks of switching from commercial soaps, my stubborn chin breakouts calmed down noticeably. The natural antioxidant balance really works.",
    author: "Ananya K.",
    initials: "AK",
    targetTag: "Blemish Control",
    verified: true,
    source: "Verified Buyer",
  },
  {
    id: "review-3",
    rating: 5,
    review: "A rare Ayurvedic formulation that delivers on its promises. My skin barrier feels nourished and deeply soothed through every wash.",
    author: "Vikram S.",
    initials: "VS",
    targetTag: "Barrier Health",
    verified: true,
    source: "Verified Buyer",
  },
  {
    id: "review-4",
    rating: 5,
    review: "The bar lasts twice as long as standard handmade soaps because of the cold-curing process. Incredible fragrance and lasting morning softness.",
    author: "Priya M.",
    initials: "PM",
    targetTag: "Hydration",
    verified: true,
    source: "Verified Buyer",
  },
];

export const TestimonialsSection: React.FC = () => {
  const [visibleCount] = useState(4);

  return (
    <Section type="normal" className="bg-[#FAF8F5]">
      {/* Section Header */}
      <SectionHeader
        tag="COMMUNITY REFLECTIONS"
        title="Loved by Mindful Bathers Across India"
        subtitle="Real reflections from verified customers who transformed their daily cleansing into a restorative ritual."
        align="left"
        reveal={false}
        className="!mb-6"
      />

      {/* Aggregate Rating Bar (Summary Card) */}
      <div className="flex flex-col items-start mb-12 sm:mb-16 w-full max-w-4xl">
        <div className="bg-white border border-[#E8E1D7] rounded-[24px] p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between w-full shadow-[0_4px_20px_rgba(35,15,56,0.03)] gap-6">
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8 text-center sm:text-left">
            {/* Huge 4.9 */}
            <div className="flex items-baseline">
              <span className="text-[64px] font-serif font-semibold text-[var(--jamun-royal)] tracking-tighter leading-none">4.9</span>
              <span className="text-2xl text-[var(--muted-slate-purple)] font-sans ml-2">/ 5.0</span>
            </div>

            {/* Stars and Reviews count */}
            <div className="flex flex-col items-center sm:items-start gap-2 mt-1 sm:mt-2">
              <div className="text-amber-500 text-3xl tracking-[0.15em] leading-none">
                ★★★★★
              </div>
              <p className="text-base text-[var(--muted-slate-purple)] font-medium font-sans mt-1">
                Based on 1,200+ verified customer reviews
              </p>
            </div>
          </div>
          
          {/* Tags */}
          <div className="flex items-center gap-3 mt-4 sm:mt-0 shrink-0">
            <span className="px-4 py-2 rounded-full border border-[#E8E1D7] bg-[#FAF8F5] text-xs font-bold text-[var(--jamun-midnight)] tracking-wide shadow-2xs">
              Google 4.9★
            </span>
            <span className="px-4 py-2 rounded-full bg-[#E8F5E9] text-green-700 border border-green-200 text-xs font-bold tracking-wide shadow-2xs">
              100% Authentic
            </span>
          </div>
        </div>
      </div>

      {/* 4 Review Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
        {TESTIMONIALS_DATA.slice(0, visibleCount).map((item) => (
          <div
            key={item.id}
            className="group relative rounded-[24px] bg-white border border-[#E8E1D7] p-6 flex flex-col justify-between shadow-[0_4px_20px_rgba(35,15,56,0.03)] transition-all duration-500 hover:shadow-[0_16px_40px_rgba(35,15,56,0.08)] hover:border-[var(--jamun-royal)] overflow-hidden"
          >
            <div>
              {/* Rating and Tag Header */}
              <div className="flex items-center justify-between mb-4 font-sans">
                <div className="text-amber-500 text-sm tracking-tight">★★★★★</div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--muted-slate-purple)] bg-[#FAF8F5] px-2.5 py-0.5 rounded-full border border-[#E8E1D7]">
                  {item.targetTag}
                </span>
              </div>

              {/* Review Text: Standardized to font-sans italic text-sm */}
              <p className="text-[var(--jamun-midnight)] text-sm italic font-sans leading-relaxed mb-6 line-clamp-4">
                &ldquo;{item.review}&rdquo;
              </p>
            </div>

            {/* Author Block */}
            <div className="pt-4 border-t border-[#E8E1D7] flex items-center justify-between font-sans">
              <div className="flex items-center gap-2.5">
                <div className="w-7 h-7 rounded-full bg-[var(--jamun-royal)] text-[#FAF8F5] flex items-center justify-center font-bold text-xs">
                  {item.initials}
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold text-[var(--jamun-royal)]">
                    {item.author}
                  </span>
                  <span className="text-[10px] text-emerald-700 font-medium flex items-center gap-1">
                    <span>✓</span> Verified Buyer
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default TestimonialsSection;
