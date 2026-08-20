import React from "react";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

export const HeroVisual: React.FC = () => {
  return (
    <div className="relative flex items-center justify-center order-1 md:order-2 w-full max-w-[460px] lg:max-w-[500px] mx-auto">
      {/* Editorial Frame Background */}
      <div className="relative w-full aspect-[1402/1122] rounded-[36px] border border-[#E8E1D7] shadow-[0_16px_45px_rgba(35,15,56,0.06)] overflow-hidden">
        
        {/* Main Product Hero Image */}
        <OptimizedImage
          src={IMAGE_ASSETS.heroBanner.src}
          alt={IMAGE_ASSETS.heroBanner.alt}
          fill
          priority={true}
          preset="hero"
          className="object-cover w-full h-full drop-shadow-xl transition-transform duration-700 ease-out hover:scale-105"
        />
      </div>
    </div>
  );
};

export default HeroVisual;
