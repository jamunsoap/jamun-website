"use client";

import React from "react";

export default function TrustBadges() {
  const badges = [
    { icon: "🔒", title: "Secure Payment", desc: "100% SSL protected payments" },
    { icon: "✓", title: "Quality Checked", desc: "Pure Ayurvedic botanical formulation" },
    { icon: "🚚", title: "Pan India Delivery", desc: "Dispatched within 24-48 business hours" },
  ];

  return (
    <div className="w-full grid grid-cols-3 gap-3 pt-2 text-center select-none">
      {badges.map((badge, idx) => (
        <div key={idx} className="flex flex-col items-center gap-1.5 p-3 bg-white border border-[var(--jamun-lilac)]/30 rounded-xl shadow-2xs">
          <div className="w-9 h-9 rounded-full bg-[var(--soft-lilac-mist)]/45 flex items-center justify-center text-base text-[var(--jamun-royal)] font-bold">
            {badge.icon}
          </div>
          <span className="text-[10px] sm:text-xs font-bold text-[var(--jamun-midnight)]">
            {badge.title}
          </span>
          <span className="text-[9px] text-[var(--muted-slate-purple)] font-medium leading-tight">
            {badge.desc}
          </span>
        </div>
      ))}
    </div>
  );
}
