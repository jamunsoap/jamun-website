"use client";

import React from "react";
import Link from "next/link";
import { Order } from "@/types/order";

interface SuccessViewProps {
  order: Order;
  onContinueShopping: () => void;
}

export default function SuccessView({ order, onContinueShopping }: SuccessViewProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center text-center p-6 gap-6 bg-[#FCFAFD]">
      {/* Animated Checkmark Icon */}
      <div className="w-16 h-16 rounded-full bg-[#EAF5E4] border border-[#39770A]/20 flex items-center justify-center text-3xl shadow-sm animate-bounce">
        ✓
      </div>

      {/* Confirmation text */}
      <div className="flex flex-col gap-1.5">
        <h3 className="font-serif font-extrabold text-2xl text-[var(--jamun-royal)]">
          Order Confirmed
        </h3>
        <p className="text-xs font-bold text-[var(--jamun-berry)]">
          Order ID: #{order.id}
        </p>
      </div>

      {/* Thank you message */}
      <p className="text-xs sm:text-sm text-[var(--jamun-midnight)] max-w-xs leading-relaxed font-medium">
        “Thank you for choosing Jamun Soap. Your natural skincare journey begins now.”
      </p>

      {/* Expected Delivery details */}
      <div className="bg-[var(--soft-lilac-mist)]/30 border border-[var(--jamun-lilac)]/30 rounded-xl p-3.5 w-full max-w-xs text-xs font-semibold text-[var(--muted-slate-purple)] flex items-center justify-center gap-2">
        <span>🚚</span>
        <span>Expected delivery: 3-7 business days</span>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3.5 w-full max-w-xs mt-4">
        {/* Track Order CTA */}
        <Link href={`/track-order?orderId=${order.id}`} onClick={onContinueShopping} className="w-full">
          <button
            className="w-full h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] hover:bg-[#562574] text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all duration-300 border-none cursor-pointer"
          >
            TRACK ORDER
          </button>
        </Link>

        {/* Continue Shopping CTA */}
        <button
          onClick={onContinueShopping}
          className="w-full h-[46px] bg-white text-[var(--jamun-royal)] border border-[var(--jamun-royal)]/30 rounded-full hover:bg-[var(--soft-lilac-mist)]/45 transition-colors duration-300 font-semibold text-xs cursor-pointer"
        >
          CONTINUE SHOPPING
        </button>
      </div>
    </div>
  );
}
