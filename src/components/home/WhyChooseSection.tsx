"use client";

import React from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Section, SectionHeader } from "@/components/layout";

const benefits = [
  {
    icon: "🫐",
    tag: "ANTIOXIDANT DEFENSE",
    title: "Rich in Ellagic Acid",
    desc: "Wild Jamun provides natural polyphenols that protect against daily environmental oxidation and premature dullness.",
  },
  {
    icon: "🫧",
    tag: "GENTLE PURIFICATION",
    title: "Deep Micro-Cleansing",
    desc: "Draws out deep dermal impurities without stripping the stratum corneum of essential moisture lipids.",
  },
  {
    icon: "🌿",
    tag: "AROMATHERAPY",
    title: "Mysore Sandalwood Calming",
    desc: "Pure steam-distilled sandalwood delivers a deeply soothing, therapeutic fragrance that grounds the senses.",
  },
  {
    icon: "🥛",
    tag: "LIPID RESTORATION",
    title: "Nourishing Goat Milk",
    desc: "Packed with natural lactic acid and vitamins A & D to soften rough texture and promote cellular renewal.",
  },
  {
    icon: "🌾",
    tag: "TONAL CLARITY",
    title: "Fermented Rice Water",
    desc: "Traditional clarifying extract that smoothens skin texture and enhances natural luminosity after every wash.",
  },
  {
    icon: "🛡️",
    tag: "CLINICAL SAFETY",
    title: "Dermatologically Tested",
    desc: "Formulated with zero sulphates, parabens, or synthetic foam boosters — completely gentle for sensitive skin.",
  },
];

export const WhyChooseSection: React.FC = () => {
  const ref = useScrollReveal();

  return (
    <Section type="normal" className="bg-[#FAF8F5]" id="why-jamun">
      <div ref={ref}>
        {/* Section Header */}
        <SectionHeader
          tag="THE APOTHECARY ADVANTAGE"
          title="Formulated for Cellular Renewal & Radiant Health"
          subtitle="Every element is selected with intention — bridging age-old herbal remedies with modern dermal biology."
          align="left"
          reveal={true}
        />

        {/* 3x2 Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 items-stretch">
          {benefits.map((card, idx) => (
            <div
              key={idx}
              className={`reveal reveal-delay-${Math.min(idx + 1, 5)} p-4 sm:p-5 rounded-[22px] bg-white border border-[#E8E1D7] shadow-[0_4px_20px_rgba(35,15,56,0.03)] hover:shadow-[0_12px_35px_rgba(35,15,56,0.07)] hover:border-[var(--jamun-royal)] transition-all duration-300 flex flex-col justify-between group`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-2xl p-2.5 rounded-xl bg-[#FAF8F5] border border-[#E8E1D7] group-hover:scale-105 transition-transform">
                    {card.icon}
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted-slate-purple)]">
                    {card.tag}
                  </span>
                </div>

                <h3 className="font-serif font-semibold text-xl text-[var(--jamun-royal)] mb-1.5">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted-slate-purple)] leading-relaxed font-sans">
                  {card.desc}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-[#E8E1D7]/60 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--muted-slate-purple)]">
                <span>100% PURE ACTIVE</span>
                <span className="text-xs">✦</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default WhyChooseSection;
