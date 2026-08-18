import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";

/**
 * 🍇 JAMUN SOAP — Order Support Banner Component (Server)
 * 
 * Styled with:
 * - Background: Solid #F2DDD0 (Warm Sandalwood)
 * - Corner Radius: 24px (rounded-[24px])
 * - Content: Personalized headings, description, and outlined CTA
 */
export const OrderSupportBanner: React.FC = () => {
  return (
    <div className="w-full rounded-[32px_12px_32px_12px] bg-gradient-to-br from-[#F2DDD0] via-[#F2DDD0] to-[#E9C7B6] border border-[#e5cebf] p-7 sm:p-9 lg:p-11 flex flex-col sm:flex-row items-center gap-6 sm:gap-8 text-center sm:text-left shadow-[0_12px_30px_rgba(242,221,208,0.15)]">
      {/* Icon */}
      <span className="text-4xl shrink-0 p-3 bg-white/60 rounded-2xl inline-block select-none shadow-xs">
        📦
      </span>

      {/* Main Content */}
      <div className="flex-1">
        <h2 className="text-h3 text-[var(--jamun-royal)] font-serif font-semibold mb-1.5 leading-tight">
          Need Help With Your Jamun Soap Order?
        </h2>
        <p className="text-body text-[var(--jamun-midnight)] leading-[1.65]">
          Track your order, check delivery updates, or get assistance with your purchase.
        </p>
      </div>

      {/* Action Trigger Link with clean color-fade hover (No animation scale/bounce) */}
      <Link href="/track-order" className="shrink-0 w-full sm:w-auto">
        <Button
          variant="secondary"
          size="lg"
          className="w-full sm:w-auto bg-white text-[#391959] border border-[#391959]/30 rounded-full hover:bg-[#F3EBF5] transition-colors duration-300 px-8 py-3.5 h-[50px] font-semibold text-sm cursor-pointer shadow-xs whitespace-nowrap flex items-center justify-center"
        >
          Track My Order
        </Button>
      </Link>
    </div>
  );
};

export default OrderSupportBanner;
