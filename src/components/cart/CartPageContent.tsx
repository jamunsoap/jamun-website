"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartContext } from "@/context/CartContext";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

export const CartPageContent: React.FC = () => {
  const router = useRouter();
  const {
    cartItems,
    cartSummary,
    updateQuantity,
    removeFromCart,
  } = useCartContext();

  const freeShippingThreshold = 449;
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - cartSummary.subtotal);
  const freeShippingProgress = Math.min(100, (cartSummary.subtotal / freeShippingThreshold) * 100);
  const totalItemCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] bg-[var(--silk-cream-canvas)] py-16 px-4 flex items-center justify-center">
        <div className="max-w-md w-full text-center bg-white border border-[var(--jamun-lilac)]/45 rounded-3xl p-8 shadow-xs">
          <div className="w-20 h-20 rounded-full bg-[var(--soft-lilac-mist)] flex items-center justify-center text-4xl mx-auto mb-6">
            🛒
          </div>
          <h1 className="text-2xl sm:text-3xl font-serif font-bold text-[var(--jamun-royal)] mb-2">
            Your Cart is Waiting
          </h1>
          <p className="text-sm text-[var(--muted-slate-purple)] font-medium mb-8 leading-relaxed">
            Add Jadui Jamun Soap to your cart and experience 100% natural antioxidant skincare for glowing skin.
          </p>
          <Link
            href="/product/jadui-jamun-soap"
            className="inline-flex items-center justify-center h-12 px-8 gradient-jamun-bg text-white font-bold text-sm tracking-wide rounded-full shadow-sm hover:shadow-[0_8px_20px_rgba(57,25,89,0.2)] transition-all"
          >
            SHOP OUR SOAP 🍇
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[var(--silk-cream-canvas)] py-10 md:py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        
        {/* Header Breadcrumb & Title */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--muted-slate-purple)] mb-3">
            <Link href="/" className="hover:text-[var(--jamun-royal)]">Home</Link>
            <span>/</span>
            <span className="text-[var(--jamun-royal)] font-bold">Shopping Cart</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-extrabold text-[var(--jamun-royal)] tracking-tight">
            Your Shopping Cart ({totalItemCount})
          </h1>
        </div>

        {/* Free Shipping Calculator Banner */}
        <div className="mb-8 bg-white border border-[var(--jamun-lilac)]/40 rounded-2xl p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between text-xs sm:text-sm font-semibold text-[var(--jamun-midnight)] mb-2">
            <span>
              {amountNeededForFreeShipping > 0
                ? `🚚 Add ₹${amountNeededForFreeShipping.toFixed(0)} more for FREE PAN India Delivery!`
                : "🎉 Congratulations! You have unlocked FREE PAN India Delivery!"}
            </span>
            <span className="font-bold text-[var(--jamun-royal)]">{freeShippingProgress.toFixed(0)}%</span>
          </div>
          <div className="w-full h-2.5 bg-[var(--soft-lilac-mist)] rounded-full overflow-hidden">
            <div
              className="h-full gradient-jamun-bg transition-all duration-500 rounded-full"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* 2-Column Split: Left Items List / Right Order Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Cart Items List */}
          <div className="lg:col-span-7 flex flex-col gap-4">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-4 sm:p-5 shadow-xs flex gap-4 sm:gap-6 items-center"
              >
                {/* Product Image Thumbnail */}
                <div className="relative w-20 sm:w-24 aspect-[1402/1122] rounded-xl overflow-hidden shrink-0">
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

                {/* Info & Quantity Modifier */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <Link href={`/product/${item.product.slug}`} className="font-serif font-bold text-base sm:text-lg text-[var(--jamun-royal)] hover:text-[var(--jamun-berry)] transition-colors truncate">
                      {item.product.title}
                    </Link>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-400 hover:text-red-500 text-lg transition-colors cursor-pointer bg-transparent border-none p-1"
                      aria-label="Remove item"
                    >
                      🗑️
                    </button>
                  </div>

                  <p className="text-xs text-[var(--muted-slate-purple)] font-medium mb-3">
                    Pack Option: <span className="font-bold text-[var(--jamun-midnight)]">{item.selectedPack.name}</span>
                  </p>

                  <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3">
                    {/* Quantity modifier controls */}
                    <div className="flex items-center border border-[var(--jamun-lilac)]/60 rounded-xl overflow-hidden bg-[var(--soft-lilac-mist)]/30">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center text-sm font-bold text-[var(--jamun-royal)] hover:bg-[var(--jamun-lilac)]/40 transition-colors cursor-pointer bg-transparent border-none"
                      >
                        -
                      </button>
                      <span className="w-9 text-center text-xs sm:text-sm font-bold text-[var(--jamun-midnight)]">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-sm font-bold text-[var(--jamun-royal)] hover:bg-[var(--jamun-lilac)]/40 transition-colors cursor-pointer bg-transparent border-none"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <span className="text-base sm:text-lg font-extrabold text-[var(--jamun-royal)]">
                        ₹{item.selectedPack.price * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div className="flex items-center justify-between pt-2">
              <Link
                href="/product/jadui-jamun-soap"
                className="inline-flex items-center gap-2 min-h-[44px] px-5 text-xs sm:text-sm font-bold text-[var(--jamun-royal)] hover:bg-[var(--soft-lilac-mist)] rounded-full border border-[var(--jamun-lilac)]/50 transition-all"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <div className="lg:col-span-5 flex flex-col gap-6">

            {/* Price Summary Breakdown Card */}
            <div className="bg-white border border-[var(--jamun-lilac)]/45 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col gap-4">
              <h3 className="font-serif font-bold text-lg text-[var(--jamun-royal)] border-b border-[var(--jamun-lilac)]/30 pb-3">
                Order Summary
              </h3>

              <div className="flex flex-col gap-2.5 text-xs sm:text-sm font-medium text-[var(--jamun-midnight)]">
                <div className="flex justify-between">
                  <span className="text-[var(--muted-slate-purple)]">Subtotal</span>
                  <span className="font-bold">₹{cartSummary.subtotal}</span>
                </div>

                <div className="flex justify-between">
                  <span className="text-[var(--muted-slate-purple)]">Estimated Shipping</span>
                  <span className="font-bold text-[#39770A]">
                    {cartSummary.shippingFee === 0 ? "FREE" : `₹${cartSummary.shippingFee}`}
                  </span>
                </div>

                <div className="border-t border-[var(--jamun-lilac)]/30 pt-3 mt-1 flex justify-between items-baseline text-base sm:text-lg font-extrabold text-[var(--jamun-royal)]">
                  <span>Total Amount</span>
                  <span className="text-xl sm:text-2xl">₹{cartSummary.grandTotal}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => router.push("/checkout")}
                className="w-full h-[52px] gradient-jamun-bg text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(57,25,89,0.25)] transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
              >
                PROCEED TO CHECKOUT 💳
              </button>

              {/* Trust Badges */}
              <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-[var(--muted-slate-purple)] pt-4 border-t border-[var(--jamun-lilac)]/30">
                <div className="flex items-center gap-1.5">
                  <span>🔒</span> 256-Bit SSL Encryption
                </div>
                <div className="flex items-center gap-1.5">
                  <span>🚚</span> Fast PAN India Delivery
                </div>
                <div className="flex items-center gap-1.5">
                  <span>💵</span> COD Available
                </div>
                <div className="flex items-center gap-1.5">
                  <span>🌿</span> 100% Ayurvedic Care
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default CartPageContent;
