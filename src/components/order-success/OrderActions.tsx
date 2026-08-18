"use client";

import React from "react";
import Link from "next/link";

interface OrderActionsProps {
  orderId: string;
  phone: string;
}

export default function OrderActions({ orderId, phone }: OrderActionsProps) {
  return (
    <div className="w-full flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
      {/* Primary: TRACK MY ORDER */}
      <Link href={`/track-order?orderId=${orderId}&phone=${phone}`} className="w-full sm:flex-1">
        <button
          className="w-full h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] hover:bg-[#562574] text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all duration-300 border-none cursor-pointer flex items-center justify-center gap-2"
        >
          <span>📦</span>
          <span>TRACK MY ORDER</span>
        </button>
      </Link>

      {/* Secondary: CONTINUE SHOPPING */}
      <Link href="/" className="w-full sm:flex-1">
        <button
          className="w-full h-[52px] bg-white text-[var(--jamun-royal)] border border-[var(--jamun-royal)]/30 hover:bg-[var(--soft-lilac-mist)]/45 transition-colors duration-300 font-semibold text-xs rounded-[20px] cursor-pointer flex items-center justify-center gap-1.5"
        >
          <span>🛍️</span>
          <span>CONTINUE SHOPPING</span>
        </button>
      </Link>
    </div>
  );
}
