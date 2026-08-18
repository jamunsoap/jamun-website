"use client";

import React from "react";
import Link from "next/link";
import { Section, SectionHeader } from "@/components/layout";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const INGREDIENTS_DATA = [
  {
    id: "jamun",
    title: "Wild Jamun Actives",
    tag: "CELLULAR DEFENSE",
    seoHook: "High Polyphenols",
    description:
      "Packed with natural Ellagic Acid and Anthocyanins to neutralize oxidative stress and clarify blemishes.",
    image: IMAGE_ASSETS.ingredients.jamun,
  },
  {
    id: "sandalwood",
    title: "Mysore Sandalwood",
    tag: "AROMATIC CALM",
    seoHook: "Santalol Oil",
    description:
      "Traditional Indian sandalwood with natural cooling agents to soothe inflammation and tone open pores.",
    image: IMAGE_ASSETS.ingredients.sandalwood,
  },
  {
    id: "goat-milk",
    title: "Pure Goat Milk",
    tag: "LIPID BARRIER",
    seoHook: "Lactic Acid",
    description:
      "Rich in medium-chain triglycerides and vitamins A & B to deeply hydrate without clogging dermal pores.",
    image: IMAGE_ASSETS.ingredients.goatMilk,
  },
  {
    id: "rice",
    title: "Fermented Rice Water",
    tag: "NATURAL RADIANCE",
    seoHook: "Inositol & Ferulic",
    description:
      "Ancient botanical extract that gently exfoliates dull dead cells and reveals natural translucent luminosity.",
    image: IMAGE_ASSETS.ingredients.rice,
  },
];

export const IngredientsShowcase: React.FC = () => {
  const ref = useScrollReveal();

  return (
    <Section type="normal" className="bg-[#FAF8F5]">
      <div ref={ref}>
        {/* Section Header */}
        <SectionHeader
          tag="THE BOTANICAL INDEX"
          title="Sacred Botanical Actives, Uncompromised Purity"
          subtitle="We source our harvest at peak seasonal potency, cold-extracting the highest bio-active nutrients for deep dermal nourishment."
          align="left"
          reveal={true}
        />

        {/* 4 Apothecary Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch max-w-6xl mx-auto">
          {INGREDIENTS_DATA.map((item, idx) => (
            <div
              key={item.id}
              className={`reveal reveal-delay-${Math.min(idx + 1, 5)} group rounded-[24px] bg-white border border-[#E8E1D7] shadow-[0_4px_20px_rgba(35,15,56,0.03)] overflow-hidden transition-all duration-500 hover:shadow-[0_16px_40px_rgba(35,15,56,0.08)] hover:border-[var(--jamun-royal)] flex flex-col justify-between`}
            >
              {/* Visual Container with Macroscopic Zoom */}
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5EDE6]">
                <OptimizedImage
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  preset="card"
                  className="object-cover w-full h-full transition-transform duration-1000 ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#160A24]/30 via-transparent to-transparent pointer-events-none" />

                {/* Minimal Tag */}
                <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-[var(--jamun-royal)] border border-[#E8E1D7] shadow-2xs">
                  {item.tag}
                </span>
              </div>

              {/* Card Body */}
              <div className="p-6 text-left flex flex-col flex-1 justify-between gap-4">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-[var(--jamun-berry)] mb-1 block">
                    {item.seoHook}
                  </span>
                  <h3 className="text-xl font-serif font-semibold text-[var(--jamun-royal)] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] text-[var(--muted-slate-purple)] leading-relaxed font-sans">
                    {item.description}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E8E1D7] flex items-center justify-between text-[11px] font-semibold text-[var(--jamun-royal)]">
                  <span>100% Unadulterated</span>
                  <span>🍃</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Section Call-out */}
        <div className="mt-14 pt-8 border-t border-[#E8E1D7] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-sm font-serif italic text-[var(--jamun-royal)]">
            <span>🍃</span>
            <span>Handcrafted in small, cold-cured batches in Gujarat, India.</span>
          </div>
          <Link
            href="/product/jadui-jamun-soap"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] font-semibold text-white bg-[var(--jamun-royal)] px-6 py-2.5 rounded-full shadow-sm hover:bg-[var(--deep-plum)] transition-all"
          >
            <span>Explore Formulations</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </Section>
  );
};

export default IngredientsShowcase;
