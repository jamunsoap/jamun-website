"use client";

import React from "react";
import Link from "next/link";

export default function SupportCard() {
  return (
    <div className="w-full bg-[var(--soft-lilac-mist)]/30 border border-[var(--jamun-lilac)]/30 rounded-2xl p-5 md:p-6 text-center shadow-2xs flex flex-col items-center gap-3 ">
      <div className="w-10 h-10 rounded-full bg-white border border-[var(--jamun-lilac)]/40 flex items-center justify-center text-lg shadow-2xs">
        💬
      </div>
      
      <div className="flex flex-col gap-1">
        <h4 className="font-sans font-bold text-sm text-[var(--jamun-royal)] uppercase tracking-wide">
          Need Help with Your Shipment?
        </h4>
        <p className="text-xs text-[var(--muted-slate-purple)] max-w-sm font-medium leading-relaxed">
          If you have any questions or experience delays, our support team is available 24/7.
        </p>
      </div>

      <div className="mt-1.5 w-full max-w-xs">
        <Link href="/contact" className="w-full">
          <button className="w-full h-11 bg-white hover:bg-[var(--soft-lilac-mist)]/50 border border-[var(--jamun-royal)]/30 text-[var(--jamun-royal)] font-bold text-sm rounded-xl cursor-pointer transition-colors">
            Contact Us
          </button>
        </Link>
      </div>
    </div>
  );
}
