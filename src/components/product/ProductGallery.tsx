"use client";
import React, { useState, useEffect } from 'react';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { IMAGE_ASSETS, BRAND_BLUR_URLS } from '@/lib/images';

const images = [
  { id: 1, src: '/images/box-with-soap.png', alt: 'Jamun Soap Box With Soap', blurDataURL: BRAND_BLUR_URLS.royalBerry, ratio: "aspect-[1402/1122]" },
  { id: 2, src: '/images/open-box-soap.png', alt: 'Jamun Soap Open Box', blurDataURL: BRAND_BLUR_URLS.softLilac, ratio: "aspect-[1402/1122]" },
  { id: 3, src: '/images/back-box-all.png', alt: 'Jamun Soap Back Box', blurDataURL: BRAND_BLUR_URLS.mulberryRose, ratio: "aspect-[1402/1122]" },
  { id: 4, src: '/images/only-soap-design.png', alt: 'Jamun Soap Design', blurDataURL: BRAND_BLUR_URLS.royalBerry, ratio: "aspect-[1402/1122]" },
  { id: 5, src: '/images/front-box-all2.png', alt: 'Jamun Soap Front Box', blurDataURL: BRAND_BLUR_URLS.softLilac, ratio: "aspect-[1402/1122]" },
  { id: 6, src: '/images/bath-soap-half.png', alt: 'Jamun Soap Half', blurDataURL: BRAND_BLUR_URLS.creamSand, ratio: "aspect-[1402/1122]" },
  { id: 7, src: '/images/soap-process-horizontal.png', alt: 'Jamun Soap Process', blurDataURL: BRAND_BLUR_URLS.royalBerry, ratio: "aspect-[1402/1122]" }
];

export default function ProductGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [fade, setFade] = useState(true);

  // Trigger smooth crossfade on active image change
  useEffect(() => {
    setFade(false);
    const timer = setTimeout(() => setFade(true), 80);
    return () => clearTimeout(timer);
  }, [activeIndex]);

  // Mobile Swipe Handler States
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const minSwipeDistance = 50;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;
    if (isLeftSwipe) {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }
    if (isRightSwipe) {
      setActiveIndex((prev) => (prev - 1 + images.length) % images.length);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full relative">

      {/* Main Image Area with Swipe support */}
      <div className={`relative w-full ${images[activeIndex].ratio} rounded-[32px] overflow-visible shadow-jamun-subtle border border-[#E8E1D7] transition-all duration-300`}>
        <div
          className="w-full h-full rounded-[32px] overflow-hidden relative"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className={`w-full h-full relative transition-opacity duration-300 ease-in-out ${fade ? 'opacity-100' : 'opacity-0'}`}>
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

      {/* Desktop Horizontal Thumbnails - Positioned Below Main Image */}
      <div className="hidden md:flex flex-row gap-2.5 w-full justify-start overflow-x-auto py-1 no-scrollbar">
        {images.map((img, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`relative w-[76px] lg:w-[86px] aspect-square rounded-2xl overflow-hidden border-2 transition-all duration-300 shrink-0 ${
              activeIndex === idx
                ? 'border-[var(--jamun-midnight)] scale-105 shadow-md'
                : 'border-[#E8E1D7] hover:border-[#D0B1D4]'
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

      {/* Mobile Swipe Indicators (Dots Row) - Hidden on desktop */}
      <div className="md:hidden flex justify-center gap-2.5 mt-2 w-full">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveIndex(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${activeIndex === idx ? 'bg-[var(--jamun-midnight)] w-6' : 'bg-[#C3B5C7] hover:bg-[var(--jamun-royal)] w-2.5'
              }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
