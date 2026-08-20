"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useCart } from "@/hooks/useCart";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

// Custom Clean Trash Icon SVG
const TrashIcon = () => (
  <svg className="w-4 h-4 text-gray-400 hover:text-red-500 transition-colors" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </svg>
);

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    isCartDrawerOpen,
    closeCartDrawer,
    updateQuantity,
    removeFromCart,
    cartSummary,
    openCheckout,
  } = useCart();

  const [showAddedFlash, setShowAddedFlash] = useState(false);
  const [errorStateMsg, setErrorStateMsg] = useState<string | null>(null);

  const prevItemsCount = useRef(cartItems.length);

  // Trigger flash message when item count increases (indicating a new item was added)
  useEffect(() => {
    if (cartItems.length > prevItemsCount.current) {
      setShowAddedFlash(true);
      const timer = setTimeout(() => setShowAddedFlash(false), 2500);
      return () => clearTimeout(timer);
    }
    prevItemsCount.current = cartItems.length;
  }, [cartItems.length]);

  if (!isCartDrawerOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop with 10% dark transparent blur */}
      <div
        className="fixed inset-0 bg-[#1F0F2E]/10 backdrop-blur-[2px] transition-opacity"
        onClick={closeCartDrawer}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        {/* Right side drawer: max-width 450px, rounded left border on desktop */}
        <div className="w-screen max-w-[450px] bg-[#FCFAFD] shadow-2xl flex flex-col md:rounded-l-[24px] border-l border-[#D0B1D4]/40 animate-in slide-in-from-right duration-300">
          
          {/* Header (24px padding on desktop, 20px on mobile) */}
          <div className="p-5 md:p-6 border-b border-[#D0B1D4]/30 flex flex-col gap-2 bg-white md:rounded-tl-[24px]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">🛍️</span>
                <h2 className="text-lg font-serif font-bold text-[#391959]">Your Cart ({cartItems.length})</h2>
              </div>
              <button
                onClick={closeCartDrawer}
                className="w-8 h-8 rounded-full border border-[#D0B1D4]/30 hover:border-[#391959]/50 hover:bg-[#F3EBF5]/40 flex items-center justify-center text-[#391959] transition-all text-sm cursor-pointer"
                aria-label="Close cart drawer"
              >
                ✕
              </button>
            </div>
            
            {/* Added confirmation flash */}
            {showAddedFlash && (
              <div className="text-xs font-semibold text-[#39770A] bg-[#EAF5E4] py-1.5 px-3 rounded-lg border border-[#39770A]/20 flex items-center gap-1.5 animate-pulse">
                <span>✓</span> Added to your cart
              </div>
            )}
          </div>

          {/* Shipping Calculator Progress Bar */}
          <div className="bg-[#F3EBF5]/40 p-4 border-b border-[#D0B1D4]/30 text-xs">
            {cartSummary.isEligibleForFreeShipping ? (
              <div className="flex items-center gap-2 text-[#39770A] font-bold">
                <span>🎉</span>
                <span>Congratulations! You earned FREE India Express Shipping!</span>
              </div>
            ) : (
              <div className="flex flex-col gap-1.5 text-[#391959]">
                <div className="flex justify-between font-semibold">
                  <span>Add ₹{cartSummary.amountNeededForFreeShipping} more for FREE Shipping!</span>
                  <span>₹{cartSummary.subtotal} / ₹{cartSummary.freeShippingThreshold}</span>
                </div>
                <div className="w-full bg-white h-2 rounded-full overflow-hidden border border-[#D0B1D4]/30">
                  <div
                    className="bg-gradient-to-r from-[#391959] to-[#67308C] h-full transition-all duration-300 rounded-full"
                    style={{
                      width: `${Math.min(
                        100,
                        (cartSummary.subtotal / cartSummary.freeShippingThreshold) * 100
                      )}%`,
                    }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Dynamic Error Banner */}
          {errorStateMsg && (
            <div className="bg-red-50 text-red-700 text-xs px-4 py-2 border-b border-red-100 flex items-center justify-between animate-in fade-in duration-255">
              <span>{errorStateMsg}</span>
              <button 
                onClick={() => setErrorStateMsg(null)}
                className="text-red-900 font-bold hover:text-red-950 ml-2"
              >
                ✕
              </button>
            </div>
          )}

          {/* Cart Item List (24px padding on desktop, 20px on mobile) */}
          <div className="flex-1 overflow-y-auto p-5 md:p-6 flex flex-col gap-4">
            {cartItems.length === 0 ? (
              /* Empty Cart State */
              <div className="flex flex-col items-center justify-center h-full text-center p-6 gap-5 text-[#5F5266]">
                <div className="w-16 h-16 rounded-full bg-[#F3EBF5]/60 flex items-center justify-center border border-[#D0B1D4]/30">
                  <svg className="w-8 h-8 text-[#391959] opacity-75" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                    <line x1="3" y1="6" x2="21" y2="6" />
                    <path d="M16 10a4 4 0 0 1-8 0" />
                  </svg>
                </div>
                <div>
                  <h3 className="font-serif font-bold text-lg text-[#391959]">
                    Your cart is waiting
                  </h3>
                  <p className="text-xs max-w-xs leading-relaxed text-[#5F5266]/80 mt-1">
                    Add Jadui Jamun Soap and experience natural freshness
                  </p>
                </div>
                <button
                  onClick={closeCartDrawer}
                  className="bg-[#391959] hover:bg-[#562574] text-white px-8 py-3 rounded-full text-xs font-semibold shadow-sm transition-all cursor-pointer border-none"
                >
                  SHOP NOW
                </button>
              </div>
            ) : (
              <>
                {/* Creative Jamun Touches: Natural freshness message */}
                <div className="bg-[var(--soft-lilac-mist)]/30 border border-[var(--jamun-lilac)]/30 rounded-xl p-3.5 flex flex-col gap-1 text-xs">
                  <p className="font-medium text-[var(--jamun-royal)]">Your natural skincare ritual is ready 🌿</p>
                  <div className="flex gap-3 text-[10px] text-[var(--muted-slate-purple)] font-medium">
                    <span>✓ Made with Jamun</span>
                    <span>✓ Dermatologically tested</span>
                  </div>
                </div>

                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 border border-[#D0B1D4]/45 rounded-[24px_8px_24px_8px] bg-[var(--card)] shadow-xs hover:border-[#67308C] transition-all duration-300 relative group/item"
                  >
                    {/* Render Product Image dynamically (90px width, aspect ratio 1.25 to fit product images exactly) */}
                    <div className="w-[90px] aspect-[1402/1122] rounded-[16px] overflow-hidden relative shrink-0 shadow-2xs border border-[#D0B1D4]/25">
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
                    
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start">
                          <h4 className="font-serif font-semibold text-[13.5px] text-[#391959] line-clamp-1 pr-4">
                            {item.product.title}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-gray-400 hover:text-red-500 p-0.5 cursor-pointer"
                            aria-label="Remove item"
                          >
                            <TrashIcon />
                          </button>
                        </div>
                        <p className="text-[11.5px] text-[#5F5266] font-medium mt-0.5">
                          {item.selectedPack.name}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {/* Redesigned Circular Qty Selector */}
                        <div className="flex items-center border border-[#D0B1D4]/50 rounded-full bg-[#FAF7FC] overflow-hidden">
                          <button
                            onClick={() => {
                              try {
                                updateQuantity(item.id, item.quantity - 1);
                              } catch (e) {
                                setErrorStateMsg("Currently unavailable");
                              }
                            }}
                            className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#391959] hover:bg-[#F3EBF5]/80 rounded-l-full cursor-pointer"
                          >
                            -
                          </button>
                          <span className="px-1.5 text-xs font-bold text-[#391959]">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => {
                              try {
                                // Simulate stock constraint (maximum 10 items)
                                if (item.quantity >= 10) {
                                  setErrorStateMsg("Maximum limit reached for this product");
                                  return;
                                }
                                updateQuantity(item.id, item.quantity + 1);
                              } catch (e) {
                                setErrorStateMsg("Currently unavailable");
                              }
                            }}
                            className="w-7 h-7 flex items-center justify-center text-xs font-bold text-[#391959] hover:bg-[#F3EBF5]/80 rounded-r-full cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                        <span className="font-bold text-sm text-[#391959]">
                          ₹{item.selectedPack.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>

          {/* Footer & Checkout Area (24px padding on desktop, 20px on mobile) */}
          {cartItems.length > 0 && (
            <div className="p-5 md:p-6 border-t border-[#D0B1D4]/30 bg-white flex flex-col gap-3.5 pb-[calc(20px+var(--safe-area-bottom))]">
              {/* Price Breakdown */}
              <div className="flex flex-col gap-1.5 text-xs text-[#5F5266]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#1F0F2E]">₹{cartSummary.subtotal}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="font-semibold text-[#1F0F2E]">
                    {cartSummary.shippingFee === 0 ? (
                      <span className="text-[#39770A] font-bold">FREE</span>
                    ) : (
                      `₹${cartSummary.shippingFee}`
                    )}
                  </span>
                </div>
                <div className="flex justify-between text-base font-extrabold text-[#391959] pt-2 border-t border-[#D0B1D4]/25 mt-1">
                  <span>Grand Total</span>
                  <span>₹{cartSummary.grandTotal}</span>
                </div>
              </div>

              {/* Trust Section Badges (Before checkout button on desktop) */}
              <div className="hidden md:flex justify-between items-center gap-2 pt-2 border-t border-[#D0B1D4]/20 mt-0.5 text-[10px] text-[#5F5266] font-semibold">
                <div>🔒 Secure Payment</div>
                <div>🚚 Pan India Delivery</div>
                <div>💵 COD Available</div>
                <div>🌿 Natural Ingredients</div>
              </div>

              {/* Desktop Checkout CTAs */}
              <div className="hidden md:flex flex-col gap-2 pt-1.5">
                <button
                  onClick={openCheckout}
                  className="w-full h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] hover:bg-[#562574] text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all duration-300 border-none flex items-center justify-center gap-2 cursor-pointer"
                >
                  PROCEED TO CHECKOUT
                </button>
                <button
                  onClick={closeCartDrawer}
                  className="w-full text-center text-xs font-semibold text-[#391959] hover:underline py-2 cursor-pointer border-none bg-transparent"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          )}

          {/* Mobile Sticky Bottom Strip (Visible inside drawer on mobile viewports) */}
          {cartItems.length > 0 && (
            <div className="md:hidden border-t border-[#D0B1D4]/30 bg-white p-4 sticky bottom-0 left-0 right-0 z-30 flex flex-col gap-3 pb-[calc(16px+var(--safe-area-bottom))]">
              {/* Trust Badges for Mobile */}
              <div className="flex justify-between items-center gap-1 text-[9px] text-[#5F5266] font-bold border-b border-[#D0B1D4]/20 pb-2">
                <div>🔒 Secure</div>
                <div>🚚 Pan India</div>
                <div>💵 COD Available</div>
                <div>🌿 Natural</div>
              </div>
              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[9px] text-[#5F5266] uppercase tracking-wider font-semibold">Total Price</span>
                  <span className="text-lg font-bold text-[#391959]">₹{cartSummary.grandTotal}</span>
                </div>
                <button
                  onClick={openCheckout}
                  className="flex-1 h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] text-white font-bold text-sm rounded-[20px] shadow-sm flex items-center justify-center cursor-pointer border-none"
                >
                  PROCEED TO CHECKOUT
                </button>
              </div>
              <button
                onClick={closeCartDrawer}
                className="w-full text-center text-[11px] font-semibold text-[#391959] hover:underline cursor-pointer border-none bg-transparent"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
