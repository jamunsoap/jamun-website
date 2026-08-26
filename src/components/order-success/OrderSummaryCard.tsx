"use client";

import React from "react";
import { CartItem } from "@/types/cart";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

interface OrderSummaryCardProps {
  items: CartItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  totalAmount: number;
}

export default function OrderSummaryCard({
  items,
  subtotal,
  discount,
  shippingFee,
  totalAmount,
}: OrderSummaryCardProps) {
  return (
    <div className="w-full h-full border border-[var(--jamun-lilac)]/45 rounded-2xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col gap-5">
      <h3 className="font-sans font-bold text-xs uppercase tracking-wider text-[var(--jamun-royal)] border-b border-[var(--jamun-lilac)]/10 pb-2.5">
        Order Summary
      </h3>

      {/* Items list */}
      <div className="flex flex-col gap-4">
        {items.map((item) => (
          <div key={item.id} className="flex items-center gap-4">
            {/* Product image */}
            <div className="w-[80px] aspect-[1402/1122] rounded-xl overflow-hidden relative shrink-0 border border-[#D0B1D4]/25">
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
            <div className="flex-1">
              <h4 className="font-sans font-bold text-sm text-[var(--jamun-midnight)] leading-snug">
                {item.product.title}
              </h4>
              <p className="text-xs text-[var(--muted-slate-purple)] font-medium mt-0.5">
                {item.selectedPack.name}
              </p>
              <p className="text-xs font-semibold text-[var(--jamun-midnight)] mt-1.5">
                Qty: {item.quantity} x ₹{item.selectedPack.price}
              </p>
            </div>

            {/* Line Price */}
            <span className="text-sm font-extrabold text-[var(--jamun-royal)] shrink-0 font-sans">
              ₹{item.selectedPack.price * item.quantity}
            </span>
          </div>
        ))}
      </div>

      <hr className="border-[var(--jamun-lilac)]/10 mt-1" />

      {/* Pricing Breakdown details */}
      <div className="flex flex-col gap-2.5 text-[13.5px] sm:text-sm text-[var(--muted-slate-purple)]">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span className="font-semibold text-[var(--jamun-midnight)]">₹{subtotal}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-[#39770A] font-semibold">
            <span>Discount Applied</span>
            <span>-₹{discount}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span>Shipping Fee</span>
          <span className="font-semibold text-[var(--jamun-midnight)]">
            {shippingFee === 0 ? <span className="text-[#39770A] font-bold">FREE</span> : `₹${shippingFee}`}
          </span>
        </div>
        
        {/* Total */}
        <div className="flex justify-between text-base font-extrabold text-[var(--jamun-royal)] pt-3 border-t border-[var(--jamun-lilac)]/15 mt-2.5">
          <span>Total Amount</span>
          <span className="font-sans text-lg font-black">₹{totalAmount}</span>
        </div>
      </div>
    </div>
  );
}
