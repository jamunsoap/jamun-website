"use client";
import React, { useState } from 'react';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { IMAGE_ASSETS } from '@/lib/images';

const images = [
  { id: 1, src: IMAGE_ASSETS.productSingleBar.src, alt: IMAGE_ASSETS.productSingleBar.alt, blurDataURL: IMAGE_ASSETS.productSingleBar.blurDataURL },
  { id: 2, src: IMAGE_ASSETS.heroBanner.src, alt: IMAGE_ASSETS.heroBanner.alt, blurDataURL: IMAGE_ASSETS.heroBanner.blurDataURL },
  { id: 3, src: IMAGE_ASSETS.productTrioPack.src, alt: IMAGE_ASSETS.productTrioPack.alt, blurDataURL: IMAGE_ASSETS.productTrioPack.blurDataURL },
  { id: 4, src: IMAGE_ASSETS.productGiftBox.src, alt: IMAGE_ASSETS.productGiftBox.alt, blurDataURL: IMAGE_ASSETS.productGiftBox.blurDataURL },
  { id: 5, src: IMAGE_ASSETS.contactLifestyle.src, alt: IMAGE_ASSETS.contactLifestyle.alt, blurDataURL: IMAGE_ASSETS.contactLifestyle.blurDataURL },
  { id: 6, src: IMAGE_ASSETS.naturalSeal.src, alt: IMAGE_ASSETS.naturalSeal.alt, blurDataURL: IMAGE_ASSETS.naturalSeal.blurDataURL }
];

const floatingBadges = [
  { icon: '🍇', text: 'Jamun', position: 'top-[10%] left-2 md:left-[-20px]' },
  { icon: '🌿', text: 'Sandalwood', position: 'top-[30%] right-2 md:right-[-20px]' },
  { icon: '🥛', text: 'Goat Milk', position: 'bottom-[30%] left-2 md:left-[-20px]' },
  { icon: '🌾', text: 'Rice', position: 'bottom-[10%] right-2 md:right-[-20px]' }
];

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [zoomStyle, setZoomStyle] = useState<React.CSSProperties>({ transformOrigin: 'center' });
  const [isZoomed, setIsZoomed] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;
    setZoomStyle({
      transformOrigin: `${x}% ${y}%`,
    });
  };
  
  return (
    <div className="flex flex-row gap-3 md:gap-4 h-full w-full relative items-start">
      {/* Vertical Thumbnail Strip (Left Side on All Breakpoints) */}
      <div className="flex flex-col gap-2.5 md:gap-4 w-[56px] md:w-[80px] shrink-0 overflow-y-auto scrollbar-none max-h-[550px] pb-2">
        {images.map((img, idx) => (
          <button 
            key={img.id}
            onClick={() => setActiveIndex(idx)}
            className={`w-[52px] h-[52px] min-w-[52px] min-h-[52px] md:w-[80px] md:h-[80px] md:min-w-[80px] md:min-h-[80px] rounded-[10px] md:rounded-[16px] overflow-hidden border-2 transition-all duration-300 relative shrink-0 ${
              activeIndex === idx ? 'border-[var(--jamun-royal)] scale-105' : 'border-transparent opacity-70 hover:opacity-100 hover:scale-105'
            }`}
          >
            <div className="w-full h-full bg-[#F2DDD0] relative">
              <OptimizedImage
                src={img.src}
                alt={img.alt}
                fill
                preset="thumbnail"
                blurDataURL={img.blurDataURL}
                className="object-cover"
              />
            </div>
          </button>
        ))}
      </div>

      {/* Main Image Area with Interactive Hover Zoom */}
      <div className="relative flex-1 w-full max-w-[550px] aspect-square rounded-[32px] bg-[#F2DDD0] overflow-visible shadow-jamun-subtle">
        <div 
          className="w-full h-full rounded-[32px] overflow-hidden cursor-zoom-in relative"
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsZoomed(true)}
          onMouseLeave={() => {
            setIsZoomed(false);
            setZoomStyle({ transformOrigin: 'center' });
          }}
        >
          <div 
            className="w-full h-full relative transition-transform duration-150 ease-out"
            style={{
              transform: isZoomed ? 'scale(1.8)' : 'scale(1)',
              ...zoomStyle
            }}
          >
            <OptimizedImage
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              priority={activeIndex === 0}
              preset="gallery"
              blurDataURL={images[activeIndex].blurDataURL}
              className="object-cover"
            />
          </div>
        </div>
        
        {/* Floating Ingredient Badges */}
        {floatingBadges.map((badge, idx) => (
          <div 
            key={idx}
            className={`absolute ${badge.position} bg-white/90 backdrop-blur-md shadow-jamun-card rounded-full px-2.5 py-1 md:px-4 md:py-2 flex items-center gap-1 md:gap-2 border border-[var(--jamun-lilac)]/40 hover:-translate-y-1 transition-transform duration-300 z-20`}
          >
            <span className="text-sm md:text-lg">{badge.icon}</span>
            <span className="text-[10px] md:text-sm font-medium text-[var(--jamun-midnight)] whitespace-nowrap">{badge.text}</span>
          </div>
        ))}
        
        {/* Swipe Indicators (Dots Row) */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2 z-20">
          {images.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${
                activeIndex === idx ? 'bg-[var(--jamun-royal)] w-4' : 'bg-[var(--jamun-royal)]/30'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
