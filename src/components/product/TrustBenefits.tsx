"use client";
import React from 'react';

const checklist = [
  "Formulated for all skin types & everyday use",
  "Dermatologically tested & safety certified",
  "Cold-cured with unadulterated botanical oils",
  "Zero synthetic sulphates, parabens, or silicones",
];

export default function TrustBenefits() {
  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-12 items-center bg-[#FAF8F5] border border-[#E8E1D7] rounded-[32px] p-6 lg:p-10 shadow-jamun-subtle">
      {/* Left Side: Luxury Trust Indicators */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 text-center flex-[1.4] w-full">
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8E1D7] flex flex-col items-center justify-center shadow-2xs hover:shadow-xs transition-shadow duration-300">
          <span className="text-3xl">🚚</span>
          <span className="block text-[14px] sm:text-[16px] mt-2 text-[var(--jamun-royal)] font-sans font-extrabold tracking-tight">
            Free Delivery
          </span>
          <span className="block text-[12px] sm:text-[13px] text-[var(--muted-slate-purple)] font-sans mt-1 font-semibold">
            On Orders ₹499+
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8E1D7] flex flex-col items-center justify-center shadow-2xs hover:shadow-xs transition-shadow duration-300">
          <span className="text-3xl">💵</span>
          <span className="block text-[14px] sm:text-[16px] mt-2 text-[var(--jamun-royal)] font-sans font-extrabold tracking-tight">
            COD Available
          </span>
          <span className="block text-[12px] sm:text-[13px] text-[var(--muted-slate-purple)] font-sans mt-1 font-semibold">
            Pay Cash At Door
          </span>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-white border border-[#E8E1D7] flex flex-col items-center justify-center shadow-2xs hover:shadow-xs transition-shadow duration-300">
          <span className="text-3xl">🛡️</span>
          <span className="block text-[14px] sm:text-[16px] mt-2 text-[var(--jamun-royal)] font-sans font-extrabold tracking-tight">
            100% Authentic
          </span>
          <span className="block text-[12px] sm:text-[13px] text-[var(--muted-slate-purple)] font-sans mt-1 font-semibold">
            Direct From Brand
          </span>
        </div>
      </div>

      {/* Right Side: Key Benefits Checklist */}
      <div className="flex flex-col gap-4 flex-1 w-full lg:border-l lg:border-[#E8E1D7] lg:pl-10">
        <h4 className="text-[11px] sm:text-[12px] font-black uppercase tracking-[0.2em] text-[#391959] mb-1">
          Our Skincare Standards
        </h4>
        {checklist.map((item, idx) => (
          <div key={idx} className="flex items-start gap-3.5 text-sm sm:text-[16px] text-[var(--jamun-midnight)] font-semibold">
            <span className="text-emerald-600 font-bold shrink-0 text-lg">✓</span>
            <span className="font-sans leading-relaxed">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
