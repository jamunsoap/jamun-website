"use client";

import React from "react";

interface CheckoutHeaderProps {
  onBack: () => void;
  showBack: boolean;
}

export default function CheckoutHeader({ onBack, showBack }: CheckoutHeaderProps) {
  return (
    <div className="w-full flex flex-col bg-white border-b border-[var(--jamun-lilac)]/30">
      {/* Top Header Row */}
      <div className="flex items-center justify-between px-5 md:px-6 py-4">
        {/* Back Button */}
        <div className="w-10">
          {showBack ? (
            <button
              onClick={onBack}
              className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--jamun-lilac)]/35 text-[var(--jamun-royal)] hover:bg-[var(--soft-lilac-mist)]/40 hover:border-[var(--jamun-royal)]/40 transition-all cursor-pointer text-base"
              aria-label="Back"
            >
              ←
            </button>
          ) : (
            <button
              onClick={onBack} // Will close checkout drawer
              className="flex items-center justify-center w-8 h-8 rounded-full border border-[var(--jamun-lilac)]/35 text-[var(--jamun-royal)] hover:bg-[var(--soft-lilac-mist)]/40 hover:border-[var(--jamun-royal)]/40 transition-all cursor-pointer text-sm"
              aria-label="Close Checkout"
            >
              ✕
            </button>
          )}
        </div>

        {/* Center: Logo */}
        <div className="flex flex-col items-center">
          <span className="font-serif font-extrabold text-lg text-[var(--jamun-royal)] tracking-wide">
            JAMUN SOAP
          </span>
          <span className="text-[9px] uppercase tracking-widest text-[var(--jamun-berry)] font-bold">
            Nature Powered Skincare
          </span>
        </div>

        {/* Right: Secure Badge */}
        <div className="w-10 flex justify-end">
          <span 
            className="text-lg cursor-help group relative" 
            title="100% Secure Checkout"
          >
            🔒
          </span>
        </div>
      </div>

      {/* Trust Strip */}
      <div className="bg-[var(--soft-lilac-mist)]/30 border-t border-[var(--jamun-lilac)]/20 py-2 px-4 text-center">
        <p className="text-[10px] sm:text-[11px] font-bold text-[var(--muted-slate-purple)] tracking-wide flex items-center justify-center gap-1.5 flex-wrap">
          <span>Safe & Secure Checkout</span>
          <span className="text-[var(--jamun-lilac)]">•</span>
          <span>COD Available</span>
          <span className="text-[var(--jamun-lilac)]">•</span>
          <span>Pan India Delivery</span>
        </p>
      </div>
    </div>
  );
}
