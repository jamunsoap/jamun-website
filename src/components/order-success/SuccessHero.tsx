"use client";

import React from "react";

interface SuccessHeroProps {
  orderId: string;
}

export default function SuccessHero({ orderId }: SuccessHeroProps) {
  return (
    <div className="flex flex-col items-center text-center gap-4 py-6">
      {/* Brand-purple checkmark circle */}
      <div className="w-16 h-16 rounded-full bg-[var(--soft-lilac-mist)] border border-[var(--jamun-lilac)] flex items-center justify-center text-3xl shadow-sm text-[var(--jamun-royal)] animate-fade-in">
        ✓
      </div>

      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-normal leading-[1.15] tracking-[-0.02em] text-[var(--jamun-royal)]">
          Your Order Is Confirmed!
        </h1>
        <p className="text-body-large text-[var(--jamun-midnight)] font-medium max-w-lg leading-relaxed">
          Thank you for choosing Jamun Soap. Your natural skincare journey starts here.
        </p>
      </div>

      <div className="flex flex-col gap-1 items-center bg-white border border-[var(--jamun-lilac)]/30 rounded-xl px-6 py-3 mt-2 shadow-2xs">
        <span className="text-xs text-[var(--muted-slate-purple)] font-bold uppercase tracking-wider">
          Order Reference
        </span>
        <span className="text-base font-serif font-extrabold text-[var(--jamun-royal)]">
          #{orderId}
        </span>
      </div>

      <p className="text-xs text-[var(--muted-slate-purple)] font-medium max-w-sm mt-1 leading-relaxed">
        We have received your order and will start processing it shortly.
      </p>
    </div>
  );
}
