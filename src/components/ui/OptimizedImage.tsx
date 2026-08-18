"use client";

import React, { useState } from "react";
import Image, { ImageProps as NextImageProps } from "next/image";
import {
  IMAGE_PRESETS,
  ImagePresetKey,
  generateBlurDataURL,
  FALLBACK_IMAGE_DATA_URL,
} from "@/lib/images";

export interface OptimizedImageProps extends Omit<NextImageProps, "alt"> {
  /** Mandatory descriptive SEO alt text for accessibility */
  alt: string;
  /** Responsive size preset matching design system tokens */
  preset?: ImagePresetKey;
  /** Aspect ratio CSS rule (e.g. '1/1', '16/9', '4/3') */
  aspectRatio?: string;
  /** Custom fallback image URL if primary src fails to load */
  fallbackSrc?: string;
  /** Enable skeleton shimmer overlay during fetch phase */
  showSkeleton?: boolean;
  /** Extra container CSS classes */
  containerClassName?: string;
}

/**
 * 🍇 JAMUN SOAP — Standard Optimized Image Component
 * 
 * High-performance wrapper around Next.js <Image />:
 * - Includes a luxury framed vector placeholder so image spaces are NEVER left empty
 * - Instant blur-up SVG placeholder (Zero Layout Shift / CLS = 0)
 * - Automatic AVIF/WebP rendering & CDN caching
 * - LCP above-the-fold preloading
 * - Smooth transition fade-in and network error fallback
 */
export const OptimizedImage: React.FC<OptimizedImageProps> = ({
  src,
  alt,
  width,
  height,
  fill,
  priority = false,
  preset,
  sizes,
  quality = 75,
  aspectRatio,
  fallbackSrc = FALLBACK_IMAGE_DATA_URL,
  showSkeleton = true,
  className = "",
  containerClassName = "",
  blurDataURL,
  placeholder,
  onLoad,
  onError,
  ...props
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Determine final image source (primary or fallback on network error)
  const finalSrc = hasError ? fallbackSrc : src;

  // Determine responsive sizes string for srcset optimization
  const resolvedSizes = sizes || (preset ? IMAGE_PRESETS[preset] : undefined);

  // Generate ultra-lightweight SVG blur placeholder
  const resolvedBlurURL = blurDataURL || generateBlurDataURL();

  const resolvedPlaceholder = placeholder || (resolvedBlurURL ? "blur" : undefined);

  return (
    <div
      className={`relative overflow-hidden bg-gradient-to-br from-[var(--soft-lilac-mist)] via-[var(--silk-cream-canvas)] to-[var(--warm-sandalwood)] ${
        showSkeleton && !isLoaded ? "image-skeleton" : ""
      } ${containerClassName}`}
      style={{
        aspectRatio: aspectRatio || undefined,
        width: fill ? "100%" : undefined,
        height: fill ? "100%" : undefined,
      }}
    >
      {/* Branded Vector Frame Placeholder (Visible while loading so space is NEVER empty) */}
      {!isLoaded && (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 border border-[var(--jamun-lilac)]/30 rounded-[inherit] z-0 select-none">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/90 shadow-sm border border-[var(--jamun-lilac)]/40 flex items-center justify-center text-xl sm:text-2xl mb-1.5 animate-pulse">
            🍇
          </div>
          <span className="font-serif font-semibold text-xs text-[var(--jamun-royal)] text-center tracking-tight">
            Jamun Soap
          </span>
          <span className="text-[8.5px] uppercase tracking-widest text-[var(--muted-slate-purple)] font-bold mt-0.5">
            Natural Skincare
          </span>
        </div>
      )}

      <Image
        src={finalSrc}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        fill={fill}
        priority={priority}
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        sizes={resolvedSizes}
        quality={quality}
        placeholder={resolvedPlaceholder}
        blurDataURL={resolvedBlurURL}
        onLoad={(e) => {
          setIsLoaded(true);
          if (onLoad) onLoad(e);
        }}
        onError={(e) => {
          setHasError(true);
          setIsLoaded(true);
          if (onError) onError(e);
        }}
        className={`relative z-10 transition-all duration-500 ease-out ${
          isLoaded ? "opacity-100 scale-100 blur-0" : "opacity-0 scale-102 blur-sm"
        } ${className}`}
        {...props}
      />
    </div>
  );
};

export default OptimizedImage;
