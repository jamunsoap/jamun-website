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

      {/* Aggregate Rating Bar */}
      <div className="flex flex-wrap items-center gap-4 mb-12 sm:mb-16 p-4.5 bg-white border border-[#E8E1D7] rounded-2xl shadow-[0_4px_20px_rgba(35,15,56,0.03)] max-w-lg">
        <div>
          <span className="text-3xl font-serif font-bold text-[var(--jamun-royal)]">4.9</span>
          <span className="text-[var(--muted-slate-purple)] text-xs ml-1 font-sans">/ 5.0</span>
        </div>
        <div className="flex flex-col font-sans">
          <div className="flex text-amber-500 text-lg tracking-tight">★★★★★</div>
          <span className="text-[11px] text-[var(--muted-slate-purple)] font-medium mt-0.5">
            Based on 1,200+ verified customer reviews
          </span>
        </div>
        <div className="flex gap-2 sm:ml-auto font-sans">
          <span className="text-[10px] font-bold bg-[#FAF8F5] text-[var(--jamun-royal)] px-3 py-1 rounded-full border border-[#E8E1D7]">
            Google 4.9★
          </span>
          <span className="text-[10px] font-bold bg-emerald-50 text-[var(--botanical-leaf-green)] px-3 py-1 rounded-full border border-emerald-200">
            100% Authentic
          </span>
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
              <p className="text-[var(--jamun-midnight)] text-sm italic font-sans leading-relaxed mb-6">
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
