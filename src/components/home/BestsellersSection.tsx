"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartContext } from "@/context/CartContext";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";
import { jaduiJamunSoap } from "@/data/product";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Section, SectionHeader } from "@/components/layout";

export const BestsellersSection: React.FC = () => {
  const router = useRouter();
  const { addToCart, openCartDrawer } = useCartContext();
  const ref = useScrollReveal();

  const products = [
    {
      id: "pack-1",
      title: "Jadui Jamun Soap",
      subtitle: "Single Botanical Bar (100g)",
      price: 299,
      originalPrice: 399,
      discount: "Save 25%",
      badge: "The Starter Bar",
      image: IMAGE_ASSETS.productSingleBar.src,
      quantity: 1,
      packOption: jaduiJamunSoap.packOptions[0],
    },
    {
      id: "pack-3",
      title: "Jadui Jamun Soap",
      subtitle: "Trio Saver Ritual (3 x 100g)",
      price: 849,
      originalPrice: 1197,
      discount: "Save 29%",
      badge: "⭐ Most Beloved Ritual",
      image: IMAGE_ASSETS.productTrioPack.src,
      quantity: 1,
      packOption: jaduiJamunSoap.packOptions[1],
      isFeatured: true,
    },
    {
      id: "pack-5",
      title: "Jadui Jamun Soap",
      subtitle: "Luxury Family Vault (5 x 100g)",
      price: 1399,
      originalPrice: 1995,
      discount: "Save 30%",
      badge: "🎁 Best Value Vault",
      image: IMAGE_ASSETS.productGiftBox.src,
      quantity: 1,
      packOption: jaduiJamunSoap.packOptions[2],
    },
  ];

  const handleAddToCart = (item: (typeof products)[0]) => {
    addToCart(jaduiJamunSoap, item.packOption, 1);
    openCartDrawer();
  };

  const handleBuyNow = (item: (typeof products)[0]) => {
    addToCart(jaduiJamunSoap, item.packOption, 1);
    router.push("/checkout");
  };

  return (
    <Section containerized={false} id="shop" className="scroll-mt-24 bg-[#FAF8F5]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6" ref={ref}>
        {/* Section Header */}
        <SectionHeader
          tag="THE BOTANICAL COLLECTION"
          title="Curated Formulations & Ritual Packs"
          subtitle="Each bar is cured for 21 days to yield rich, non-melting lather with potent botanical actives."
          align="center"
          reveal={true}
        />

        {/* 3 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {products.map((item, idx) => (
            <div
              key={item.id}
              className={`reveal reveal-delay-${Math.min(idx + 1, 5)} relative bg-white rounded-[26px] border transition-all duration-500 flex flex-col justify-between overflow-hidden group ${
                item.isFeatured
                  ? "border-[var(--jamun-royal)] shadow-[0_20px_50px_rgba(35,15,56,0.12)] sm:-translate-y-2"
                  : "border-[#E8E1D7] shadow-[0_6px_25px_rgba(35,15,56,0.04)] hover:shadow-[0_16px_40px_rgba(35,15,56,0.08)] hover:border-[#D0B1D4]"
              }`}
            >
              {/* Product Visual Frame */}
              <div className="relative w-full h-[280px] bg-gradient-to-b from-[#FAF8F5] to-[#F5EDE6]/60 flex items-center justify-center p-8 overflow-hidden">
                {/* Badge Tag */}
                <span
                  className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full border shadow-2xs z-10 select-none ${
                    item.isFeatured
                      ? "bg-[var(--jamun-royal)] text-white border-transparent"
                      : "bg-white/90 text-[var(--jamun-royal)] border-[#E8E1D7]"
                  }`}
                >
                  {item.badge}
                </span>

                <Link
                  href={`/product/jadui-jamun-soap?pack=${item.packOption.id}`}
                  className="w-full h-full flex items-center justify-center cursor-pointer"
                >
                  <OptimizedImage
                    src={item.image}
                    alt={item.title}
                    fill
                    preset="card"
                    className="object-contain p-4 transition-transform duration-700 ease-out group-hover:scale-108 drop-shadow-md"
                  />
                </Link>
              </div>

              {/* Product Metadata & Actions */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6 text-left">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 text-xs mb-1.5">
                    <span>★★★★★</span>
                    <span className="text-[11px] text-[var(--muted-slate-purple)] font-semibold ml-1 font-sans">
                      (4.9)
                    </span>
                  </div>

                  <Link href={`/product/jadui-jamun-soap?pack=${item.packOption.id}`}>
                    <h3 className="text-xl font-serif font-semibold text-[var(--jamun-royal)] group-hover:text-[var(--jamun-berry)] transition-colors leading-tight">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-[var(--muted-slate-purple)] mt-1 font-sans">
                    {item.subtitle}
                  </p>

                  {/* Price & Savings Pill */}
                  <div className="flex items-baseline gap-2.5 mt-4 pt-3 border-t border-[#E8E1D7]">
                    <span className="text-2xl font-serif font-bold text-[var(--jamun-royal)]">
                      ₹{item.price}
                    </span>
                    <span className="text-xs text-[var(--muted-slate-purple)] line-through">
                      ₹{item.originalPrice}
                    </span>
                    <span className="text-[10px] font-bold text-[var(--botanical-leaf-green)] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                      {item.discount}
                    </span>
                  </div>
                </div>

                {/* Dual Action Buttons */}
                <div className="flex flex-col gap-2.5 pt-2">
                  <button
                    onClick={() => handleBuyNow(item)}
                    className="w-full h-11 rounded-full bg-[var(--jamun-royal)] text-[#FAF8F5] text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 hover:bg-[var(--deep-plum)] hover:shadow-md cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <span>Instant Checkout</span>
                    <span>→</span>
                  </button>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-full h-10 rounded-full border border-[#E8E1D7] bg-white hover:bg-[#FAF8F5] text-[var(--jamun-royal)] text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-300 hover:border-[var(--jamun-royal)] cursor-pointer"
                  >
                    Add To Bag
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-16 text-center text-xs text-[var(--muted-slate-purple)] flex flex-wrap items-center justify-center gap-x-6 gap-y-2 select-none font-sans">
          <span>🛡️ 100% Genuine Ayurvedic Formulation</span>
          <span className="hidden sm:inline">•</span>
          <span>⚡ Same Day Dispatch</span>
          <span className="hidden sm:inline">•</span>
          <span>🔒 256-Bit SSL Encrypted Checkout</span>
        </div>
      </div>
    </Section>
  );
};

export default BestsellersSection;
