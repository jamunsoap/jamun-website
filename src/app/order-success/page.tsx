import React, { Suspense } from "react";
import type { Metadata } from "next";
import OrderSuccessPage from "@/components/order-success/OrderSuccessPage";

export const metadata: Metadata = {
  title: "Order Confirmed | Jadui Jamun Soap",
  description: "Your order has been placed successfully. Thank you for choosing Jadui Jamun Soap. Track your shipment status here.",
  keywords: ["order confirmed", "track Jadui Jamun order", "natural skincare confirmation", "Indian botanical skincare purchase"],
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
      <OrderSuccessPage />
    </Suspense>
  );
}
