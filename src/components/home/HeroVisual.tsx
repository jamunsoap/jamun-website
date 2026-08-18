import React from "react";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

export const HeroVisual: React.FC = () => {
  const ingredientPills = [
    {
      label: "Wild Jamun Actives",
      icon: "🍇",
      position: "top-4 -left-2 sm:-left-4",
    },
    {
      label: "Mysore Sandalwood",
      icon: "🌿",
      position: "bottom-8 -left-3 sm:-left-5",
    },
    {
      label: "Pure Goat Milk",
      icon: "🥛",
      position: "top-1/3 -right-2 sm:-right-4",
    },
  ];

  return (
    <div className="relative flex items-center justify-center order-1 md:order-2 w-full max-w-[460px] lg:max-w-[500px] mx-auto">
      {/* Editorial Frame Background with Soft Ambient Gradient */}
      <div className="relative w-full aspect-square bg-gradient-to-tr from-[#F4EFF8] via-[#FAF8F5] to-[#F5EDE6] rounded-[36px] p-6 sm:p-8 border border-[#E8E1D7] shadow-[0_16px_45px_rgba(35,15,56,0.06)] flex items-center justify-center">
        
        {/* Main Product Hero Image */}
        <OptimizedImage
          src={IMAGE_ASSETS.heroBanner.src}
          alt={IMAGE_ASSETS.heroBanner.alt}
          width={800}
          height={800}
          priority={true}
          preset="hero"
          className="object-contain rounded-2xl w-full h-full drop-shadow-xl transition-transform duration-700 ease-out hover:scale-105"
          containerClassName="w-full h-full flex items-center justify-center"
        />

        {/* Minimalist Floating Ingredient Pills */}
        {ingredientPills.map((pill, index) => (
          <div
            key={index}
            className={`absolute ${pill.position} bg-white/90 backdrop-blur-md border border-[#E8E1D7] px-3.5 py-1.5 rounded-full shadow-[0_4px_16px_rgba(35,15,56,0.05)] flex items-center gap-1.5 transition-all duration-300 hover:border-[var(--jamun-royal)] hover:scale-105 select-none z-10`}
          >
            <span className="text-xs">{pill.icon}</span>
            <span className="text-[11px] font-semibold tracking-wide text-[var(--jamun-royal)]">
              {pill.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HeroVisual;
