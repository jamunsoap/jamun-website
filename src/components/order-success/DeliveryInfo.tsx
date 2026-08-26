"use client";

import React from "react";
import { ShippingAddress } from "@/types/order";

interface DeliveryInfoProps {
  address: ShippingAddress;
}

export default function DeliveryInfo({ address }: DeliveryInfoProps) {
  // Calculate dynamic delivery estimate (1 to 4 days from now)
  const today = new Date();
  
  const startDelivery = new Date(today);
  startDelivery.setDate(today.getDate() + 1);

  const endDelivery = new Date(today);
  endDelivery.setDate(today.getDate() + 4);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", { day: "numeric", month: "short" });
  };

  return (
    <div className="w-full h-full border border-[var(--jamun-lilac)]/45 rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-5">
      {/* Delivery Estimate Box */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-[var(--muted-slate-purple)]">
          Estimated Delivery
        </h4>
        <div className="flex items-center gap-2.5 bg-[var(--soft-lilac-mist)]/30 border border-[var(--jamun-lilac)]/30 rounded-xl px-4 py-3.5 text-[15px] font-bold text-[var(--jamun-royal)]">
          <span>🚚</span>
          <span>Expected delivery: {formatDate(startDelivery)} – {formatDate(endDelivery)}</span>
        </div>
      </div>

      <hr className="border-[var(--jamun-lilac)]/10" />

      {/* Shipping Address */}
      <div className="flex flex-col gap-2.5">
        <h4 className="text-[10px] sm:text-xs uppercase tracking-widest font-bold text-[var(--muted-slate-purple)]">
          Shipping Address
        </h4>
        <div className="flex flex-col gap-1.5 text-[13.5px] sm:text-sm text-[var(--jamun-midnight)] font-medium leading-relaxed">
          <p className="font-bold text-[15px] sm:text-base text-[var(--jamun-royal)]">{address.fullName}</p>
          <p>{address.streetAddress}</p>
          {address.apartment && <p>{address.apartment}</p>}
          <p>
            {address.city}, {address.state} – {address.pincode}
          </p>
          <div className="mt-2.5 pt-2.5 border-t border-dashed border-[var(--jamun-lilac)]/25 flex flex-col gap-1 text-xs sm:text-[13px] text-[var(--muted-slate-purple)]">
            <p className="font-semibold">
              📞 Phone: <span className="font-bold text-[var(--jamun-royal)]">+91 {address.phone}</span>
            </p>
            {address.email && (
              <p className="font-semibold">
                ✉️ Email: <span className="font-bold text-[var(--jamun-royal)]">{address.email}</span>
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
