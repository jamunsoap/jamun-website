import React from "react";
import { HeroBenefits } from "./HeroBenefits";
import { HeroActions } from "./HeroActions";

export const HeroContent: React.FC = () => {
  return (
    <div className="flex flex-col justify-center order-2 md:order-1 text-left max-w-xl">
      {/* Editorial Category Label */}
      <div className="flex items-center gap-2 mb-3">
        <span className="w-6 h-[1px] bg-[var(--jamun-royal)]" />
        <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--jamun-royal)]">
          Pure Botanical Alchemy
        </span>
      </div>

      {/* Main Serif Headline */}
      <h1 className="text-4xl sm:text-5xl lg:text-[56px] text-[var(--jamun-royal)] font-serif font-normal leading-[1.08] tracking-[-0.03em]">
        The Healing Ritual of <span className="italic font-normal">Pure Jamun</span>
      </h1>

      {/* Narrative Description */}
      <p className="text-sm sm:text-base text-[var(--muted-slate-purple)] mt-4 leading-relaxed font-sans max-w-lg">
        Slow-crafted with wild antioxidant-rich Jamun, pure Mysore Sandalwood, and clarifying Rice Water. Designed to gently detoxify pores, preserve natural lipids, and restore cellular glow.
      </p>

      {/* Minimalist Benefit Bullet Indicators */}
      <HeroBenefits />

      {/* CTA Actions */}
      <HeroActions />

      {/* Micro Social Proof Bar */}
      <div className="mt-8 pt-6 border-t border-[#E8E1D7] flex items-center gap-4 text-xs text-[var(--muted-slate-purple)]">
        <div className="flex text-amber-500 text-sm tracking-tighter">
          ★★★★★
        </div>
        <span className="font-semibold text-[var(--jamun-royal)]">4.9 / 5.0</span>
        <span className="text-[#E8E1D7]">|</span>
        <span>Trusted by 1,200+ mindful bathers</span>
      </div>
    </div>
  );
};

export default HeroContent;
