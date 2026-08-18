import React, { Suspense } from "react";
import type { Metadata } from "next";
import { CartPageContent } from "@/components/cart";

export const metadata: Metadata = {
  title: "Shopping Cart | Jadui Jamun Soap",
  description: "View your selected Jadui Jamun Soap items and calculate free delivery eligibility.",
  keywords: ["Jamun Soap cart", "checkout skincare", "ayurvedic soap cart"],
};

export default function CartPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[var(--silk-cream-canvas)]">
          <div className="w-10 h-10 border-4 border-[var(--jamun-lilac)] border-t-[var(--jamun-royal)] rounded-full animate-spin" />
        </div>
      }
    >
      <CartPageContent />
    </Suspense>
  );
}
