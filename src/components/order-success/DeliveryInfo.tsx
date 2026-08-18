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
    <div className="w-full border border-[var(--jamun-lilac)]/45 rounded-2xl bg-white p-5 md:p-6 shadow-xs flex flex-col gap-4">
      {/* Delivery Estimate Box */}
      <div className="flex flex-col gap-2">
        <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--muted-slate-purple)]">
          Estimated Delivery
        </h4>
        <div className="flex items-center gap-2.5 bg-[var(--soft-lilac-mist)]/30 border border-[var(--jamun-lilac)]/30 rounded-xl px-4 py-3 text-sm font-extrabold text-[var(--jamun-royal)]">
          <span>🚚</span>
          <span>Expected delivery: {formatDate(startDelivery)} – {formatDate(endDelivery)}</span>
        </div>
      </div>

      <hr className="border-[var(--jamun-lilac)]/15" />

      {/* Shipping Address */}
      <div className="flex flex-col gap-2">
        <h4 className="text-xs uppercase tracking-wider font-bold text-[var(--muted-slate-purple)]">
          Shipping Address
        </h4>
        <div className="flex flex-col gap-1 text-xs text-[var(--jamun-midnight)] font-medium leading-relaxed">
          <p className="font-bold text-sm text-[var(--jamun-royal)]">{address.fullName}</p>
          <p>{address.streetAddress}</p>
          {address.apartment && <p>{address.apartment}</p>}
          <p>
            {address.city}, {address.state} – {address.pincode}
          </p>
          <p className="mt-2 text-[var(--muted-slate-purple)] font-semibold">
            📞 Phone: +91 {address.phone}
          </p>
          {address.email && (
            <p className="text-[var(--muted-slate-purple)] font-semibold">
              ✉️ Email: {address.email}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
