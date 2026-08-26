"use client";

import React from "react";

interface SuccessHeroProps {
  orderId: string;
}

export default function SuccessHero({ orderId }: SuccessHeroProps) {
  return (
    <div className="flex flex-col items-center text-center gap-4 pb-6 pt-0">
      <div className="flex flex-col gap-2">
        <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-serif font-normal leading-[1.15] tracking-[-0.02em] text-[var(--jamun-royal)] flex items-center justify-center gap-2.5 flex-wrap">
          <span>Your Order Is Confirmed!</span>
          <span className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[var(--soft-lilac-mist)] border border-[var(--jamun-lilac)] text-lg sm:text-xl text-[var(--jamun-royal)] shadow-sm animate-fade-in">
            ✓
          </span>
        </h1>
        <p className="text-body-large text-[var(--jamun-midnight)] font-medium max-w-lg leading-relaxed">
          Thank you for choosing Jamun Soap. Your natural skincare journey starts here.
        </p>
      </div>

      <div className="flex flex-col gap-1 items-center bg-white border border-[var(--jamun-lilac)]/30 rounded-xl px-6 py-3 mt-2 shadow-2xs">
        <span className="text-xs text-[var(--muted-slate-purple)] font-bold uppercase tracking-wider">
          Order Reference
        </span>
        <span className="text-base font-sans font-black tracking-wide text-[var(--jamun-royal)]">
          #{orderId}
        </span>
      </div>

      <p className="text-xs text-[var(--muted-slate-purple)] font-medium max-w-sm mt-1 leading-relaxed">
        We have received your order and will start processing it shortly.
      </p>
    </div>
  );
}
