"use client";

import React from "react";

export default function TrustBadges() {
  const badges = [
    { icon: "🔒", title: "Secure Payment", desc: "100% SSL protected payments" },
    { icon: "✓", title: "Quality Checked", desc: "Pure Ayurvedic botanical formulation" },
    { icon: "🚚", title: "Pan India Delivery", desc: "Dispatched within 24-48 business hours" },
  ];

  return (
    <div className="w-full grid grid-cols-3 gap-4 pt-4 text-center">
      {badges.map((badge, idx) => (
        <div key={idx} className="flex flex-col items-center gap-2.5 p-4 sm:p-5 bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl shadow-sm hover:shadow-md transition-shadow duration-300">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[var(--soft-lilac-mist)]/50 border border-[var(--jamun-lilac)]/20 flex items-center justify-center text-lg sm:text-xl text-[var(--jamun-royal)] font-bold">
            {badge.icon}
          </div>
          <span className="text-xs sm:text-sm font-bold text-[var(--jamun-royal)] uppercase tracking-wide">
            {badge.title}
          </span>
          <span className="text-[10px] sm:text-xs text-[var(--muted-slate-purple)] font-medium leading-relaxed">
            {badge.desc}
          </span>
        </div>
      ))}
    </div>
  );
}
