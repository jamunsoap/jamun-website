import React from 'react';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { IMAGE_ASSETS } from '@/lib/images';

export default function ProductStory() {
  return (
    <div className="flex flex-col md:flex-row items-center gap-12 max-w-5xl mx-auto">
      <div className="w-full md:w-1/2 flex flex-col gap-6 text-center md:text-left">
        <h2 className="text-display text-[var(--jamun-royal)]">Why Jadui Jamun?</h2>
        <p className="text-body-large text-[var(--muted-slate-purple)]">
          More than a soap, it is a refreshing skincare ritual inspired by nature.
        </p>
        
        <div className="flex flex-col gap-8 mt-4 text-left">
          <div className="flex flex-col gap-2">
            <h3 className="text-h3 text-[var(--jamun-berry)]">Deep Cleansing</h3>
            <p className="text-body text-[var(--jamun-midnight)]">Removes impurities while keeping skin fresh.</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-h3 text-[var(--jamun-berry)]">Natural Nourishment</h3>
            <p className="text-body text-[var(--jamun-midnight)]">Powered by botanical ingredients.</p>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-h3 text-[var(--jamun-berry)]">Fresh Fragrance</h3>
            <p className="text-body text-[var(--jamun-midnight)]">Long lasting natural freshness.</p>
          </div>
        </div>
      </div>
      
      <div className="w-full md:w-1/2 mt-8 md:mt-0">
        <div className="relative w-full aspect-[4/5] max-h-[600px] rounded-[32px] overflow-hidden shadow-jamun-hover bg-[#F2DDD0]">
          <OptimizedImage
            src={IMAGE_ASSETS.aboutStory.src}
            alt={IMAGE_ASSETS.aboutStory.alt}
            fill
            preset="gallery"
            blurDataURL={IMAGE_ASSETS.aboutStory.blurDataURL}
            className="object-cover"
          />
        </div>
      </div>
    </div>
  );
}
