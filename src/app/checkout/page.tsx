import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CheckoutPageContent } from "@/components/checkout";

export const metadata: Metadata = {
  title: "Secure Checkout | Jadui Jamun Soap",
  description: "Fast 1-page checkout for Jadui Jamun Soap. Enter your contact details and address to complete your purchase securely via Razorpay.",
  keywords: ["secure checkout", "buy Jamun soap", "fast delivery skincare", "secure payment skincare"],
};

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--silk-cream-canvas)]">
          <div className="w-10 h-10 border-4 border-[var(--jamun-lilac)] border-t-[var(--jamun-royal)] rounded-full animate-spin" />
        </div>
      }
    >
      <CheckoutPageContent />
    </Suspense>
  );
}
