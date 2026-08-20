"use client";

import React, { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { jaduiJamunSoap } from "@/data/product";



export default function ProductInformation() {
  const [selectedPack, setSelectedPack] = useState(jaduiJamunSoap.packOptions[0]);
  const [quantity, setQuantity] = useState(1);
  const [priceKey, setPriceKey] = useState(0);

  const handlePackChange = (pack: typeof selectedPack) => {
    setSelectedPack(pack);
    setPriceKey((k) => k + 1);
  };

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1 && newQuantity <= 10) {
      setQuantity(newQuantity);
    }
  };

  const { addToCart, openCartDrawer, openCheckout } = useCart();

  const currentPrice = selectedPack.price * quantity;
  const originalPrice = selectedPack.originalPrice * quantity;
  const discountPercent = Math.round(
    ((originalPrice - currentPrice) / originalPrice) * 100
  );

  const handleAddToCart = () => {
    addToCart(jaduiJamunSoap, selectedPack, quantity);
    openCartDrawer();
  };

  const handleBuyNow = () => {
    addToCart(jaduiJamunSoap, selectedPack, quantity);
    openCheckout();
  };

  return (
    <div className="flex flex-col gap-5 text-left">
      {/* Brand Title */}
      <div>
        <h1 className="text-[42px] text-[var(--jamun-royal)] font-serif font-semibold leading-[1.12] tracking-[-0.02em] mb-2">
          Jadui Jamun Antioxidant Bar
        </h1>

        {/* Rating & Social Proof Tag */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex text-amber-500 text-sm">★★★★★</div>
          <span className="text-sm font-bold text-[var(--jamun-royal)]">4.9 / 5.0</span>
          <span className="text-[#E8E1D7]">|</span>
          <span className="text-sm text-[var(--muted-slate-purple)] font-medium">
            1,200+ Verified Rituals
          </span>
          <span className="text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-0.5 rounded-full">
            In Stock
          </span>
        </div>
      </div>

      {/* Price Presentation with Flash Animation */}
      <div
        key={priceKey}
        className="flex flex-wrap items-baseline gap-3.5 pb-4 border-b border-[#E8E1D7] price-animate"
      >
        <span className="text-[42px] font-sans font-extrabold text-[var(--jamun-royal)] leading-none">
          ₹{currentPrice}
        </span>
        <span className="text-lg sm:text-xl text-[var(--muted-slate-purple)] line-through font-medium">
          ₹{originalPrice}
        </span>
        <span className="text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full">
          Save {discountPercent}% Off
        </span>
        <span className="text-xs sm:text-sm text-[var(--muted-slate-purple)] w-full -mt-2 font-sans font-medium">
          Inclusive of all taxes &amp; free shipping on ₹499+
        </span>
      </div>

      {/* Narrative Lead */}
      <p className="text-sm sm:text-base text-[var(--muted-slate-purple)] leading-relaxed font-sans font-medium">
        A purifying ritual bar enriched with cold-extracted wild Jamun, Mysore Sandalwood, and fatty-acid rich Goat Milk to deeply balance dermal tone and lock in long-lasting moisture.
      </p>

      {/* Pack Size Selector */}
      <div className="pt-1">
        <span className="text-[11.5px] sm:text-[12.5px] font-bold uppercase tracking-[0.2em] text-[#391959] block mb-2.5">
          Select Ritual Size
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {jaduiJamunSoap.packOptions.map((pack) => {
            const packSavings = Math.round(((pack.originalPrice - pack.price) / pack.originalPrice) * 100);
            const isSelected = selectedPack.id === pack.id;
            return (
              <button
                key={pack.id}
                onClick={() => handlePackChange(pack)}
                className={`p-3 sm:p-3.5 rounded-xl border transition-all duration-300 text-left flex flex-col justify-between gap-1 cursor-pointer relative overflow-hidden ${
                  isSelected
                    ? "border-[var(--jamun-royal)] bg-white shadow-[0_6px_20px_rgba(35,15,56,0.06)] ring-1 ring-[var(--jamun-royal)]"
                    : "border-[#E8E1D7] bg-[#FAF8F5] hover:bg-white text-[var(--muted-slate-purple)] hover:border-[#D0B1D4]"
                }`}
              >
                {packSavings > 0 && (
                  <span className="absolute top-2 right-2 text-[10.5px] sm:text-[11.5px] font-black text-[#391959] bg-[#F3EBF5] border border-[#D0B1D4]/60 px-2 py-0.5 rounded-md">
                    {packSavings}% OFF
                  </span>
                )}
                
                <div className="flex items-center justify-between mt-0.5">
                  <span
                    className={`text-[13.5px] sm:text-[14.5px] font-bold tracking-tight ${
                      isSelected
                        ? "text-[var(--jamun-royal)]"
                        : "text-[var(--jamun-midnight)]"
                    }`}
                  >
                    {pack.name}
                  </span>
                </div>
                
                <div className="flex items-center justify-between w-full mt-2 pt-1 border-t border-[#E8E1D7]/40">
                  <span className="text-base sm:text-lg font-sans font-black text-[var(--jamun-royal)]">
                    ₹{pack.price}
                  </span>
                  
                  {/* Premium Concentric Radio Ring */}
                  <div className={`w-3.5 h-3.5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
                    isSelected ? "border-[var(--jamun-royal)]" : "border-gray-300"
                  }`}>
                    {isSelected && (
                      <div className="w-1.5 h-1.5 rounded-full bg-[var(--jamun-royal)]" />
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity & CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-3.5">
        {/* Sleek Minimalist Quantity Counter */}
        <div className="flex items-center justify-between border border-[#E8E1D7] rounded-full bg-white px-2.5 h-[50px] w-full sm:w-[130px] shrink-0 shadow-2xs">
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center text-base font-bold text-[var(--jamun-royal)] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            onClick={() => handleQuantityChange(-1)}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="font-sans font-bold text-sm sm:text-base text-[var(--jamun-royal)] ">
            {quantity}
          </span>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center text-base font-bold text-[var(--jamun-royal)] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            onClick={() => handleQuantityChange(1)}
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>

        {/* Primary & Secondary Action CTAs */}
        <div className="flex flex-1 gap-3">
          <button
            onClick={handleBuyNow}
            className="flex-1 h-[50px] rounded-full bg-[var(--jamun-royal)] text-[#FAF8F5] text-sm uppercase tracking-[0.14em] font-bold transition-all duration-300 hover:bg-[var(--deep-plum)] hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Buy Now</span>
            <span>→</span>
          </button>

          <button
            onClick={handleAddToCart}
            className="flex-1 h-[50px] rounded-full border-2 border-[var(--jamun-royal)] bg-white hover:bg-[var(--soft-lilac-mist)]/30 text-[var(--jamun-royal)] text-sm uppercase tracking-[0.12em] font-bold transition-all duration-300 cursor-pointer"
          >
            Add To Cart
          </button>
        </div>
      </div>

    </div>
  );
}
