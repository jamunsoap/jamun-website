"use client";

import React, { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { Button } from "@/components/ui/Button";
import { IMAGE_ASSETS } from "@/lib/images";

interface OrderSummaryProps {
  selectedMethod?: string;
}

export default function OrderSummary({ selectedMethod = "UPI" }: OrderSummaryProps) {
  const {
    cartItems,
    cartSummary,
    updateQuantity,
    removeFromCart,
  } = useCart();

  const [isOpen, setIsOpen] = useState(false);

  const totalQty = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  // Dynamic shipping calculation based on payment method
  const subtotal = cartSummary.subtotal;
  const isOnlinePayment = selectedMethod && selectedMethod !== "COD";
  const isEligibleForFreeShipping = subtotal >= 449;
  const shippingFee = (isOnlinePayment || isEligibleForFreeShipping || cartItems.length === 0) ? 0 : 49;
  const grandTotal = Math.max(0, subtotal + shippingFee);

  return (
    <div className="w-full border border-[var(--jamun-lilac)]/40 rounded-[16px] bg-white overflow-hidden shadow-jamun-card transition-all">
      {/* Toggle Header */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between p-4 bg-[var(--soft-lilac-mist)]/20 hover:bg-[var(--soft-lilac-mist)]/40 transition-colors"
      >
        <div className="flex items-center gap-2 text-[var(--jamun-royal)] font-semibold text-sm">
          <span>🛒</span>
          <span>Order Summary ({totalQty} {totalQty === 1 ? "item" : "items"})</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-bold text-sm text-[var(--jamun-royal)]">
            ₹{grandTotal}
          </span>
          <span className="text-[var(--jamun-royal)] text-xs">
            {isOpen ? "▲ Hide" : "▼ Show"}
          </span>
        </div>
      </button>

      {/* Summary Content Body */}
      {isOpen && (
        <div className="p-4 flex flex-col gap-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Items list */}
          <div className="flex flex-col gap-3 max-h-[220px] overflow-y-auto pr-1">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--jamun-lilac)]/15 last:border-0 last:pb-0"
              >
                {/* Thumbnail */}
                <div className="w-[50px] aspect-[1402/1122] rounded-lg overflow-hidden relative shrink-0 border border-[#D0B1D4]/20">
                  <OptimizedImage
                    src={
                      item.selectedPack.quantity === 3
                        ? IMAGE_ASSETS.productTrioPack.src
                        : item.selectedPack.quantity >= 5
                        ? IMAGE_ASSETS.productGiftBox.src
                        : IMAGE_ASSETS.productSingleBar.src
                    }
                    alt={item.product.title}
                    fill
                    preset="thumbnail"
                    className="object-cover"
                  />
                </div>

                {/* Details */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-serif font-bold text-xs text-[var(--jamun-midnight)] truncate">
                    {item.product.title}
                  </h4>
                  <p className="text-[10px] text-[var(--muted-slate-purple)] font-medium mt-0.5">
                    {item.selectedPack.name}
                  </p>
                </div>

                {/* Qty edit */}
                <div className="flex items-center border border-[var(--jamun-lilac)]/50 rounded-full overflow-hidden shrink-0">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="w-6 h-6 flex items-center justify-center text-xs font-bold text-[var(--jamun-royal)] hover:bg-[var(--soft-lilac-mist)]/50 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-1.5 text-xs font-bold text-[var(--jamun-midnight)] min-w-[12px] text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-6 h-6 flex items-center justify-center text-xs font-bold text-[var(--jamun-royal)] hover:bg-[var(--soft-lilac-mist)]/50 cursor-pointer"
                  >
                    +
                  </button>
                </div>

                {/* Item Total Price */}
                <span className="text-xs font-bold text-[var(--jamun-royal)] shrink-0 min-w-[50px] text-right">
                  ₹{item.selectedPack.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <hr className="border-[var(--jamun-lilac)]/30" />

          {/* Price Breakdown details */}
          <div className="flex flex-col gap-1.5 text-[11px] text-[var(--muted-slate-purple)] pt-1">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-[var(--jamun-midnight)]">₹{cartSummary.subtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping Fee</span>
              <span className="font-semibold text-[var(--jamun-midnight)]">
                {shippingFee === 0 ? (
                  <span className="text-[#39770A] font-bold">FREE</span>
                ) : (
                  `₹${shippingFee}`
                )}
              </span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-[var(--jamun-royal)] pt-2 border-t border-[var(--jamun-lilac)]/25 mt-1">
              <span>Grand Total</span>
              <span>₹{grandTotal}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
