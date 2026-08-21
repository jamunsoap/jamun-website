"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartContext } from "@/context/CartContext";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Section, SectionHeader } from "@/components/layout";

export const BestsellersSection: React.FC = () => {
  const router = useRouter();
  const { product, addToCart, openCartDrawer } = useCartContext();
  const ref = useScrollReveal();

  const products = [
    {
      id: "pack-1",
      title: "Jadui Jamun Soap",
      subtitle: "Single Botanical Bar (100g)",
      price: product.packOptions[0].price,
      originalPrice: product.packOptions[0].originalPrice,
      discount: `Save ${product.packOptions[0].discountPercentage}%`,
      badge: "The Starter Bar",
      image: IMAGE_ASSETS.productSingleBar.src,
      quantity: 1,
      packOption: product.packOptions[0], // Pack of 1
    },
    {
      id: "pack-3",
      title: "Jadui Jamun Soap",
      subtitle: "Trio Ritual Pack (3 x 100g)",
      price: product.packOptions[2].price,
      originalPrice: product.packOptions[2].originalPrice,
      discount: `Save ${product.packOptions[2].discountPercentage}%`,
      badge: "🔥 BEST VALUE",
      image: IMAGE_ASSETS.productGiftBox.src,
      quantity: 1,
      packOption: product.packOptions[2], // Pack of 3
      isFeatured: true,
    },
    {
      id: "pack-2",
      title: "Jadui Jamun Soap",
      subtitle: "Duo Saver Ritual (2 x 100g)",
      price: product.packOptions[1].price,
      originalPrice: product.packOptions[1].originalPrice,
      discount: `Save ${product.packOptions[1].discountPercentage}%`,
      badge: "⭐ Duo Saver Pack",
      image: IMAGE_ASSETS.productTrioPack.src,
      quantity: 1,
      packOption: product.packOptions[1], // Pack of 2
    },
  ];

  const handleAddToCart = (item: (typeof products)[0]) => {
    addToCart(product, item.packOption, 1);
    openCartDrawer();
  };

  const handleBuyNow = (item: (typeof products)[0]) => {
    addToCart(product, item.packOption, 1);
    openCartDrawer();
  };

  return (
    <Section type="normal" id="shop" className="scroll-mt-24 bg-[#FAF8F5]">
      <div ref={ref}>
        {/* Section Header */}
        <SectionHeader
          tag="THE BOTANICAL COLLECTION"
          title="Curated Formulations & Ritual Packs"
          subtitle="Each bar is cured for 21 days to yield rich, non-melting lather with potent botanical actives."
          align="left"
          reveal={true}
        />

        {/* 3 Product Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch max-w-6xl mx-auto">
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
              <div className="relative w-full aspect-[1402/1122] overflow-hidden">
                {/* Badge Tag */}
                <span
                  className={`absolute top-4 left-4 text-[10px] font-bold uppercase tracking-[0.16em] px-3.5 py-1.5 rounded-full border shadow-2xs z-10  ${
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
                    className="object-cover w-full h-full transition-transform duration-700 ease-out drop-shadow-md"
                  />
                </Link>
              </div>

              {/* Product Metadata & Actions */}
              <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between gap-6 text-left">
                <div>
                  <div className="flex items-center gap-1 text-amber-500 text-base mb-1.5">
                    <span>★★★★★</span>
                    <span className="text-xs text-[var(--muted-slate-purple)] font-semibold ml-1 font-sans">
                      (4.9)
                    </span>
                  </div>

                  <Link href={`/product/jadui-jamun-soap?pack=${item.packOption.id}`}>
                    <h3 className="text-xl font-serif font-semibold text-[var(--jamun-royal)] transition-colors leading-tight">
                      {item.title}
                    </h3>
                  </Link>
                  <p className="text-xs text-[var(--muted-slate-purple)] mt-1 font-sans">
                    {item.subtitle}
                  </p>

                  {/* Price & Savings Pill */}
                  <div className="flex items-baseline gap-2.5 mt-4 pt-3 border-t border-[#E8E1D7]">
                    <span className="text-3xl font-sans font-extrabold text-[var(--jamun-royal)]">
                      ₹{item.price}
                    </span>
                    <span className="text-sm text-[var(--muted-slate-purple)] line-through">
                      ₹{item.originalPrice}
                    </span>
                    <span className="text-[12px] font-bold text-[var(--botanical-leaf-green)] bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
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
                    <span>Buy Now</span>
                    <span>→</span>
                  </button>

                  <button
                    onClick={() => handleAddToCart(item)}
                    className="w-full h-10 rounded-full border border-[#E8E1D7] bg-white hover:bg-[#FAF8F5] text-[var(--jamun-royal)] text-xs uppercase tracking-[0.14em] font-semibold transition-all duration-300 hover:border-[var(--jamun-royal)] cursor-pointer"
                  >
                    Add To Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default BestsellersSection;
