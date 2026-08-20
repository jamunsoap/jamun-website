"use client";
import React from 'react';
import { useCart } from '@/hooks/useCart';
import { useRouter } from 'next/navigation';
import { jaduiJamunSoap } from '@/data/product';

import { Button } from '@/components/ui/Button';

export default function FinalCTA() {
  const { addToCart } = useCart();
  const router = useRouter();

  const handleBuyNow = () => {
    // Default to first variant
    addToCart(jaduiJamunSoap, jaduiJamunSoap.packOptions[0], 1);
    router.push('/checkout');
  };

  return (
    <div className="w-full gradient-jamun-bg rounded-[32px] overflow-hidden shadow-jamun-glow relative py-16 px-6 text-center">
      {/* Background decorations */}
      <div className="absolute top-[-50px] left-[-50px] w-48 h-48 bg-white/5 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute bottom-[-50px] right-[-50px] w-64 h-64 bg-[var(--jamun-berry)]/20 rounded-full blur-3xl pointer-events-none" />
      
      <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
        <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-normal leading-[1.15] tracking-[-0.02em] text-white mb-6">Experience The Magic Of Jadui Jamun</h2>
        <p className="text-white/80 text-lg mb-8 max-w-md">
          Join 120+ happy customers in discovering the refreshing skincare ritual inspired by nature.
        </p>
        <Button 
          onClick={handleBuyNow}
          variant="secondary"
          size="lg"
          className="text-[var(--jamun-royal)] bg-white hover:bg-gray-100 hover:scale-105"
        >
          BUY JADUI JAMUN
        </Button>
      </div>
    </div>
  );
}
