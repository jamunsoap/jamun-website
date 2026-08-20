import React from 'react';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { IMAGE_ASSETS } from '@/lib/images';

export default function ProductStory() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-10 md:gap-14 max-w-5xl mx-auto">
      {/* Left Column: Text (Expanded to 55% to fit heading in single line) */}
      <div className="w-full md:w-[55%] flex flex-col gap-5 text-left">
        <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-serif font-semibold text-[var(--jamun-royal)] leading-tight whitespace-nowrap">
          Why Jadui Jamun?
        </h2>
        <p className="text-base text-[var(--muted-slate-purple)] leading-relaxed font-sans font-medium">
          More than a soap, it is a refreshing skincare ritual inspired by nature.
        </p>
        
        <div className="flex flex-col gap-6 mt-4 text-left">
          <div className="flex flex-col gap-1.5">
            <h3 className="text-lg font-serif font-semibold text-[var(--jamun-berry)]">
              Deep Cleansing & Sebum Control
            </h3>
            <p className="text-sm text-[var(--jamun-midnight)] leading-relaxed font-sans">
              Gently flushes out environmental impurities and excess oils from the pores without breaking the skin's protective acid mantle, keeping the barrier calm.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-lg font-serif font-semibold text-[var(--jamun-berry)]">
              Antioxidant & Botanical Nourishment
            </h3>
            <p className="text-sm text-[var(--jamun-midnight)] leading-relaxed font-sans">
              Powered by active Ellagic Acid from Wild Jamun extract and Santalol oil from Mysore Sandalwood to repair environmental stress damage and soothe inflammation.
            </p>
          </div>
          <div className="flex flex-col gap-1.5">
            <h3 className="text-lg font-serif font-semibold text-[var(--jamun-berry)]">
              Aromatic Self-Care Ritual
            </h3>
            <p className="text-sm text-[var(--jamun-midnight)] leading-relaxed font-sans">
              Distills a refreshing, long-lasting natural fragrance that grounds your senses, turning your everyday bathing routine into a sacred healing ritual.
            </p>
          </div>
        </div>
      </div>
      
      {/* Right Column: Image (Slightly reduced to 45% width to reduce size by 5%) */}
      <div className="w-full md:w-[45%] max-w-[390px] mt-8 md:mt-0 mx-auto">
        <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden shadow-jamun-hover border border-[#E8E1D7]">
          <OptimizedImage
            src={IMAGE_ASSETS.whyJaduiJamun.src}
            alt={IMAGE_ASSETS.whyJaduiJamun.alt}
            fill
            preset="gallery"
            className="object-cover w-full h-full"
          />
        </div>
      </div>
    </div>
  );
}
