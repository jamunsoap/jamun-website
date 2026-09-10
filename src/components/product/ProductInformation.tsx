"use client";

import React, { useState, useEffect } from "react";
import { useCart } from "@/hooks/useCart";

export default function ProductInformation() {
  const { product, addToCart, openCartDrawer } = useCart();
  const [selectedPack, setSelectedPack] = useState(product.packOptions[0]);
  const [quantity, setQuantity] = useState(1);
  const [priceKey, setPriceKey] = useState(0);

  // Sync selected pack when product options change (e.g. after sync with backend)
  useEffect(() => {
    const matchingPack = product.packOptions.find(p => p.id === selectedPack.id) || product.packOptions[0];
    setSelectedPack(matchingPack);
  }, [product]);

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

  const currentPrice = selectedPack.price * quantity;
  const originalPrice = selectedPack.originalPrice * quantity;
  const discountPercent = Math.round(
    ((originalPrice - currentPrice) / originalPrice) * 100
  );

  const handleAddToCart = () => {
    addToCart(product, selectedPack, quantity);
    openCartDrawer();
  };

  const handleBuyNow = () => {
    addToCart(product, selectedPack, quantity);
    openCartDrawer();
  };

  return (
    <div className="flex flex-col gap-3.5 text-left">
      {/* Brand Title */}
      <div>
        <h1 
          className="text-[var(--jamun-royal)] font-serif font-semibold leading-[1.12] tracking-[-0.02em] mb-2"
          style={{ fontSize: "42px" }}
        >
          {product.title || "Jadui Jamun Antioxidant Bar"}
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
        className="flex flex-wrap items-baseline gap-2.5 pb-2 border-b border-[#E8E1D7] price-animate"
      >
        <span className="text-[38px] sm:text-[42px] font-sans font-extrabold text-[var(--jamun-royal)] leading-none">
          ₹{currentPrice}
        </span>
        <span className="text-lg sm:text-xl text-[var(--muted-slate-purple)] line-through font-medium">
          ₹{originalPrice}
        </span>
        <span className="text-sm font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full">
          Save {discountPercent}% Off
        </span>
        <span className="text-xs text-[var(--muted-slate-purple)] w-full font-sans font-medium mt-1">
          Inclusive of all taxes &amp; free shipping on ₹449+
        </span>
      </div>

      {/* Simplified Easy-to-Understand Description */}
      <p className="text-xs sm:text-sm text-[var(--muted-slate-purple)] leading-relaxed font-sans font-medium">
        {product.description || "A natural bath soap made with real Jamun, Sandalwood, Goat Milk, and Rice. It helps remove sun tan, clears pimples and dark spots, gently exfoliates dead skin, and keeps your skin soft and glowing. Safe and gentle for everyday use."}
      </p>

      {/* ── Pack Size Selector ── */}
      <div className="pt-0.5">
        <p className="text-[11px] font-bold uppercase tracking-[0.25em] text-[var(--muted-slate-purple)] mb-2.5">
          Select Pack Size
        </p>

        <div className="flex flex-col gap-2.5 max-w-[480px] w-full">
          {product.packOptions.map((pack) => {
            const savings   = Math.round(((pack.originalPrice - pack.price) / pack.originalPrice) * 100);
            const perSoap   = Math.round(pack.price / pack.quantity);
            const isSelected = selectedPack.id === pack.id;
            const isPopular  = pack.id === 'pack-3';

            return (
              <button
                key={pack.id}
                onClick={() => handlePackChange(pack)}
                className={`relative w-full flex items-center justify-between px-4.5 py-3 rounded-2xl border-2 transition-all duration-300 text-left cursor-pointer ${
                  isSelected
                    ? 'border-[var(--jamun-royal)] bg-[#F5ECF8] shadow-[0_4px_16px_rgba(57,25,89,0.06)]'
                    : 'border-[#E8E1D7] bg-[#FAF8F5] hover:bg-white hover:border-[#D0B1D4] shadow-2xs'
                }`}
              >
                {/* Elegant floating banner for Popular Option */}
                {isPopular && (
                  <div className="absolute top-0 right-6 -translate-y-1/2">
                    <span className="bg-[var(--jamun-royal)] text-white text-[9.5px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                      Best Value
                    </span>
                  </div>
                )}

                {/* Left Side: Pack Name & Specification */}
                <div className="flex flex-col gap-0.5">
                  <span className={`text-[14px] font-bold tracking-tight ${isSelected ? 'text-[var(--jamun-royal)]' : 'text-[var(--jamun-midnight)]'}`}>
                    {pack.name}
                  </span>
                  <span className="text-[11.5px] text-[var(--muted-slate-purple)] font-medium font-sans">
                    {pack.quantity} bar{pack.quantity > 1 ? 's' : ''} · ₹{perSoap}/bar
                  </span>
                </div>

                {/* Right Side: Pricing & Savings */}
                <div className="flex items-center gap-4">
                  <div className="flex flex-col items-end gap-0.5">
                    <span className={`text-[16px] font-extrabold font-sans ${isSelected ? 'text-[var(--jamun-royal)]' : 'text-[var(--jamun-midnight)]'}`}>
                      ₹{pack.price}
                    </span>
                    <span className="text-[11.5px] text-[var(--muted-slate-purple)] line-through font-sans">
                      ₹{pack.originalPrice}
                    </span>
                  </div>
                  
                  {/* Savings Badge */}
                  <span className={`text-[10.5px] font-bold px-2 py-1 rounded-lg transition-colors duration-300 ${
                    isSelected
                      ? 'bg-[var(--jamun-royal)] text-white shadow-3xs'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                  }`}>
                    {savings}% OFF
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Quantity & CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 pt-2">
        {/* Sleek Minimalist Quantity Counter */}
        <div className="flex items-center justify-between border border-[#E8E1D7] rounded-full bg-white px-2.5 h-[48px] w-full sm:w-[120px] shrink-0 shadow-2xs">
          <button
            className="w-7 h-7 rounded-full flex items-center justify-center text-base font-bold text-[var(--jamun-royal)] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
            onClick={() => handleQuantityChange(-1)}
            aria-label="Decrease quantity"
          >
            -
          </button>
          <span className="font-sans font-bold text-sm sm:text-base text-[var(--jamun-royal)] ">
            {quantity}
          </span>
          <button
            className="w-7 h-7 rounded-full flex items-center justify-center text-base font-bold text-[var(--jamun-royal)] hover:bg-[#FAF8F5] transition-colors cursor-pointer"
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
            className="flex-1 h-[48px] rounded-full bg-[var(--jamun-royal)] text-[#FAF8F5] text-xs uppercase tracking-[0.14em] font-bold transition-all duration-300 hover:bg-[var(--deep-plum)] hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5"
          >
            <span>Buy Now</span>
            <span>→</span>
          </button>

          <button
            onClick={handleAddToCart}
            className="flex-1 h-[48px] rounded-full border-2 border-[var(--jamun-royal)] bg-white hover:bg-[var(--soft-lilac-mist)]/30 text-[var(--jamun-royal)] text-xs uppercase tracking-[0.12em] font-bold transition-all duration-300 cursor-pointer"
          >
            Add To Cart
          </button>
        </div>
      </div>
    </div>
  );
}
