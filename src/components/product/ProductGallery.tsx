"use client";
import React, { useState } from 'react';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { IMAGE_ASSETS, BRAND_BLUR_URLS } from '@/lib/images';

const images = [
  { id: 2, src: '/images/box-with-soap.png', alt: 'Jamun Soap Box With Soap', blurDataURL: BRAND_BLUR_URLS.royalBerry, ratio: "aspect-[1402/1122]" },
  { id: 3, src: '/images/open-box-soap.png', alt: 'Jamun Soap Open Box', blurDataURL: BRAND_BLUR_URLS.softLilac, ratio: "aspect-[1402/1122]" },
  { id: 4, src: '/images/back-box-all.png', alt: 'Jamun Soap Back Box', blurDataURL: BRAND_BLUR_URLS.mulberryRose, ratio: "aspect-[1402/1122]" },
  { id: 5, src: '/images/bath-soap-half.png', alt: 'Jamun Soap Half', blurDataURL: BRAND_BLUR_URLS.creamSand, ratio: "aspect-[1402/1122]" },
  { id: 6, src: '/images/soap-process-horizontal.png', alt: 'Jamun Soap Process', blurDataURL: BRAND_BLUR_URLS.royalBerry, ratio: "aspect-[1402/1122]" }
];



export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(1);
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
    <div className="flex flex-col md:flex-row gap-4 h-full w-full relative items-start">
      
      {/* Left Side: Desktop Vertical Thumbnails */}
      <div className="hidden md:flex flex-col gap-2.5 w-[60px] lg:w-[72px] shrink-0">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`relative w-full aspect-[1402/1122] rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
              activeIndex === idx ? 'border-[var(--jamun-midnight)] opacity-100 scale-105 shadow-md' : 'border-transparent opacity-60 hover:opacity-100 hover:border-[#E8E1D7]'
            }`}
          >
            <OptimizedImage
              src={img.src}
              alt={img.alt}
              fill
              preset="gallery"
              blurDataURL={img.blurDataURL}
              className="object-cover"
            />
          </button>
        ))}
      </div>

      {/* Right Side: Main Image Area with Interactive Hover Zoom */}
      <div className={`relative w-full flex-1 ${images[activeIndex].ratio} rounded-[32px] overflow-visible shadow-jamun-subtle border border-[#E8E1D7] transition-all duration-300`}>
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
            className="w-full h-full relative transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
            style={{
               transform: isZoomed ? 'scale(1.3)' : 'scale(1)',
              ...zoomStyle
            }}
          >
            <OptimizedImage
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              priority={true}
              preset="gallery"
              blurDataURL={images[activeIndex].blurDataURL}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </div>

      {/* Mobile Swipe Indicators (Dots Row) - Hidden on desktop */}
      <div className="md:hidden flex justify-center gap-2.5 mt-2 w-full">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeIndex === idx ? 'bg-[var(--jamun-midnight)] w-6' : 'bg-[#C3B5C7] hover:bg-[var(--jamun-royal)] w-2.5'
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
      
    </div>
  );
}
