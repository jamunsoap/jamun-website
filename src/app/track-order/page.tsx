import React, { Suspense } from "react";
import type { Metadata } from "next";
import TrackOrderPage from "@/components/track-order/TrackOrderPage";

export const metadata: Metadata = {
  title: "Track Your Order | Jadui Jamun Soap",
  description: "Enter your Order ID or registered Mobile Number to track the live shipment status of your Jadui Jamun Soap package. No login needed.",
  keywords: ["track Jadui Jamun order", "active shipment status", "natural skincare order tracking"],
};

export default function Page() {
  return (
    <Suspense 
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--silk-cream-canvas)]">
          <div className="w-10 h-10 border-4 border-[var(--jamun-lilac)] border-t-[var(--jamun-royal)] rounded-full animate-spin" />
        </div>
      }
    >
      <TrackOrderPage />
    </Suspense>
  );
}
