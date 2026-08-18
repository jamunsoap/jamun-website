"use client";

import React, { useState } from "react";
import { useCart } from "@/hooks/useCart";
import { jaduiJamunSoap } from "@/data/product";

const checklist = [
  "Formulated for all skin types & everyday use",
  "Dermatologically tested & safety certified",
  "Cold-cured with unadulterated botanical oils",
  "Zero synthetic sulphates, parabens, or silicones",
];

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
    <div className="flex flex-col gap-6 text-left">
      {/* Category Marker & Brand Title */}
      <div>
        <div className="flex items-center gap-2 mb-2">
          <span className="w-5 h-[1px] bg-[var(--jamun-royal)]" />
          <span className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--jamun-royal)]">
            Slow-Crafted Ayurvedic Soap
          </span>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[40px] text-[var(--jamun-royal)] font-serif font-normal leading-[1.12] tracking-[-0.02em] mb-3">
          Jadui Jamun Antioxidant Bar
        </h1>

        {/* Rating & Social Proof Tag */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex text-amber-500 text-sm">★★★★★</div>
          <span className="text-xs font-bold text-[var(--jamun-royal)]">4.9 / 5.0</span>
          <span className="text-[#E8E1D7]">|</span>
          <span className="text-xs text-[var(--muted-slate-purple)]">
            1,200+ Verified Rituals
          </span>
          <span className="text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            In Stock
          </span>
        </div>
      </div>

      {/* Price Presentation with Flash Animation */}
      <div
        key={priceKey}
        className="flex flex-wrap items-baseline gap-3.5 pb-4 border-b border-[#E8E1D7] price-animate"
      >
        <span className="text-3xl sm:text-4xl font-sans font-bold text-[var(--jamun-royal)]">
          ₹{currentPrice}
        </span>
        <span className="text-base sm:text-lg text-[var(--muted-slate-purple)] line-through">
          ₹{originalPrice}
        </span>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-full">
          Save {discountPercent}% Off
        </span>
        <span className="text-xs text-[var(--muted-slate-purple)] w-full -mt-2 font-sans">
          Inclusive of all taxes &amp; free shipping on ₹499+
        </span>
      </div>

      {/* Narrative Lead */}
      <p className="text-sm sm:text-base text-[var(--muted-slate-purple)] leading-relaxed font-sans">
        A purifying ritual bar enriched with cold-extracted wild Jamun, Mysore Sandalwood, and fatty-acid rich Goat Milk to deeply balance dermal tone and lock in long-lasting moisture.
      </p>

      {/* Key Benefits Checklist */}
      <div className="flex flex-col gap-2.5 my-1">
        {checklist.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[var(--jamun-midnight)]">
            <span className="text-xs text-emerald-600 font-bold">✓</span>
            <span className="font-medium font-sans">{item}</span>
          </div>
        ))}
      </div>

      {/* Pack Size Selector */}
      <div className="pt-2">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--jamun-royal)] block mb-3">
          Select Ritual Size
        </span>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {jaduiJamunSoap.packOptions.map((pack) => (
            <button
              key={pack.id}
              onClick={() => handlePackChange(pack)}
              className={`p-3.5 rounded-2xl border transition-all duration-300 text-left flex flex-col justify-between gap-1 cursor-pointer ${
                selectedPack.id === pack.id
                  ? "border-[var(--jamun-royal)] bg-white shadow-[0_8px_25px_rgba(35,15,56,0.08)] ring-1 ring-[var(--jamun-royal)]"
                  : "border-[#E8E1D7] bg-[#FAF8F5] hover:bg-white text-[var(--muted-slate-purple)] hover:border-[#D0B1D4]"
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-bold ${
                    selectedPack.id === pack.id
                      ? "text-[var(--jamun-royal)]"
                      : "text-[var(--jamun-midnight)]"
                  }`}
                >
                  {pack.name}
                </span>
                {selectedPack.id === pack.id && (
                  <span className="w-2 h-2 rounded-full bg-[var(--jamun-royal)]" />
                )}
              </div>
              <span className="text-xs font-sans font-bold text-[var(--jamun-royal)]">
                ₹{pack.price}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Quantity & CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-3">
        {/* Sleek Minimalist Quantity Counter */}
        <div className="flex items-center justify-between border border-[#E8E1D7] rounded-full bg-white px-2 h-12 w-full sm:w-[130px] shrink-0">
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-[var(--jamun-royal)] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            onClick={() => handleQuantityChange(-1)}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="font-sans font-bold text-sm text-[var(--jamun-royal)] select-none">
            {quantity}
          </span>
          <button
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-[var(--jamun-royal)] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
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
            className="flex-1 h-12 rounded-full bg-[var(--jamun-royal)] text-[#FAF8F5] text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 hover:bg-[var(--deep-plum)] hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Buy Now</span>
            <span>→</span>
          </button>

          <button
            onClick={handleAddToCart}
            className="flex-1 h-12 rounded-full border border-[#E8E1D7] bg-white hover:bg-[#FAF8F5] text-[var(--jamun-royal)] text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-300 hover:border-[var(--jamun-royal)] cursor-pointer"
          >
            Add To Bag
          </button>
        </div>
      </div>

      {/* Luxury Trust Indicators */}
      <div className="mt-4 pt-6 border-t border-[#E8E1D7] grid grid-cols-3 gap-3 text-center text-xs font-semibold text-[var(--jamun-royal)] select-none">
        <div className="p-2.5 rounded-xl bg-white border border-[#E8E1D7]">
          <span>🚚</span>
          <span className="block text-[11px] mt-1 text-[var(--muted-slate-purple)] font-sans">
            Free Delivery ₹499+
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-[#E8E1D7]">
          <span>💵</span>
          <span className="block text-[11px] mt-1 text-[var(--muted-slate-purple)] font-sans">
            COD Available
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-[#E8E1D7]">
          <span>🛡️</span>
          <span className="block text-[11px] mt-1 text-[var(--muted-slate-purple)] font-sans">
            100% Authentic
          </span>
        </div>
      </div>
    </div>
  );
}
