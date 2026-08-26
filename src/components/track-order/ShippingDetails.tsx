"use client";

import React from "react";
import Link from "next/link";
import { ShippingAddress } from "@/types/order";

interface ShippingDetailsProps {
  courierName?: string;
  trackingNumber?: string;
  address: ShippingAddress;
}

export default function ShippingDetails({
  courierName = "India Express Courier",
  trackingNumber = "EXP-IN-8402910",
  address,
}: ShippingDetailsProps) {
  return (
    <div className="w-full border border-[var(--jamun-lilac)]/45 rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-4">
      <h4 className="font-sans font-bold text-xs uppercase tracking-wider text-[var(--jamun-royal)] border-b border-[var(--jamun-lilac)]/10 pb-2.5">
        Shipping & Delivery Info
      </h4>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm font-medium">
        {/* Logistics Info */}
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-col gap-0.5">
            <span className="text-xs uppercase tracking-wider font-bold text-[var(--muted-slate-purple)]">
              Courier Partner
            </span>
            <p className="text-[var(--jamun-midnight)] font-bold">{courierName}</p>
          </div>
          
          <div className="flex flex-col gap-0.5">
            <span className="text-xs uppercase tracking-wider font-bold text-[var(--muted-slate-purple)]">
              Tracking Number
            </span>
            <p className="text-[var(--jamun-midnight)] font-mono font-bold tracking-wide select-all">
              {trackingNumber}
            </p>
          </div>
        </div>

        {/* Address Info */}
        <div className="flex flex-col gap-0.5 sm:border-l sm:border-[var(--jamun-lilac)]/15 sm:pl-4">
          <span className="text-xs uppercase tracking-wider font-bold text-[var(--muted-slate-purple)]">
            Delivery Destination
          </span>
          <div className="text-[var(--jamun-midnight)] font-medium leading-relaxed mt-1">
            <p className="font-bold text-[var(--jamun-royal)]">{address.fullName}</p>
            <p className="mt-0.5">{address.streetAddress}</p>
            <p>
              {address.city}, {address.state} – {address.pincode}
            </p>
          </div>
        </div>
      </div>

      <hr className="border-[var(--jamun-lilac)]/15 mt-1" />

      {/* Support CTA Option */}
      <div className="flex justify-between items-center bg-[var(--soft-lilac-mist)]/30 border border-[var(--jamun-lilac)]/30 p-3 rounded-xl text-sm">
        <div className="flex flex-col">
          <span className="font-bold text-[var(--jamun-royal)]">Need Help?</span>
          <span className="text-xs text-[var(--muted-slate-purple)] font-medium">
            Contact us for queries regarding this package
          </span>
        </div>
        <Link
          href="/contact"
          className="btn-jamun-secondary text-xs px-3.5 py-1.5 h-auto text-[var(--jamun-royal)] border-[var(--jamun-royal)]/40 hover:bg-[var(--soft-lilac-mist)] border font-bold rounded-lg cursor-pointer transition-colors flex items-center justify-center"
        >
          Contact Support
        </Link>
      </div>
    </div>
  );
}
