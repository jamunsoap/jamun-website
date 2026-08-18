"use client";

import React from "react";
import Link from "next/link";

export const HeroActions: React.FC = () => {
  return (
    <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
      {/* Primary CTA (Luxury Obsidian Pill) */}
      <Link
        href="/product/jadui-jamun-soap"
        className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full bg-[var(--jamun-royal)] text-[#FAF8F5] text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 hover:bg-[var(--deep-plum)] hover:shadow-[0_8px_25px_rgba(35,15,56,0.18)] hover:-translate-y-0.5 cursor-pointer"
      >
        <span>Shop The Ritual</span>
        <span>→</span>
      </Link>

      {/* Secondary CTA (Refined Cashmere Border) */}
      <a
        href="#shop"
        className="inline-flex items-center justify-center gap-2 h-12 px-7 rounded-full border border-[#E8E1D7] bg-white/70 hover:bg-white text-[var(--jamun-royal)] text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 hover:border-[var(--jamun-royal)] hover:-translate-y-0.5 cursor-pointer"
      >
        <span>View Collection</span>
      </a>
    </div>
  );
};

export default HeroActions;
