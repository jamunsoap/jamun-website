"use client";
import React, { useState, useEffect } from 'react';
import { useCart } from '@/hooks/useCart';
import { useRouter } from 'next/navigation';
import { jaduiJamunSoap } from '@/data/product';

export default function MobileStickyCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const { addToCart, openCheckout } = useCart();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => {
      // Show CTA only after scrolling down 600px (approx past main buy form)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleBuyNow = () => {
    // Default to the first pack (1 Bar)
    const selectedPack = jaduiJamunSoap.packOptions[0];
    addToCart(jaduiJamunSoap, selectedPack, 1);
    openCheckout();
  };

  if (!isVisible) return null;

  return (
    <div className="mobile-sticky-cta md:hidden animate-in slide-in-from-bottom duration-300">
      <div className="flex items-center justify-between gap-4">
        <div className="flex flex-col">
          <span className="font-serif font-semibold text-[var(--jamun-midnight)]">Jadui Jamun Soap</span>
          <span className="text-[var(--jamun-royal)] font-bold">₹299</span>
        </div>
        <button 
          onClick={handleBuyNow}
          className="btn-jamun-primary flex-1 py-3 px-6 h-auto cursor-pointer"
        >
          BUY NOW
        </button>
      </div>
    </div>
  );
}
