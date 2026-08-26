"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/hooks/useCart";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

/**
 * 🍇 JADUI JAMUN — Modern Apothecary Luxury Floating Navbar
 */
export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { totalItemsCount, openCartDrawer } = useCart();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Hydration guard
  useEffect(() => {
    setMounted(true);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Scroll listener for dynamic glass elevation
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/product/jadui-jamun-soap" },
    { name: "About Us", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("/product")) return pathname.startsWith("/product");
    return pathname === href;
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 pt-3 sm:pt-4">
      <div className="mx-auto w-full max-w-[1100px] px-4 sm:px-6">
        <div
          className={`w-full h-[66px] sm:h-[70px] px-5 sm:px-8 rounded-full border transition-all duration-500 flex items-center justify-between ${
          isScrolled
            ? "bg-[#F4EBF9]/95 backdrop-blur-xl border-[#E8E1D7] shadow-[0_10px_35px_rgba(35,15,56,0.06)]"
            : "bg-[#F4EBF9]/85 backdrop-blur-md border-[#E8E1D7]/70 shadow-[0_4px_20px_rgba(35,15,56,0.03)]"
        }`}
      >
        {/* 1. BRAND LOGOTYPE (Left) */}
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }
          }}
          className="flex items-center gap-2.5 group shrink-0"
        >
          <div className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-105 flex items-center justify-center">
            <OptimizedImage
              src={IMAGE_ASSETS.brandLogo.src}
              alt={IMAGE_ASSETS.brandLogo.alt}
              fill
              sizes="(max-width: 640px) 36px, 40px"
              className="object-contain"
            />
          </div>
          <span className="font-serif font-semibold text-lg sm:text-xl tracking-[-0.02em] text-[var(--jamun-royal)] group-hover:text-[var(--jamun-berry)] transition-colors leading-none">
            Jadui Jamun
          </span>
        </Link>

        {/* 2. CENTER NAV LINKS (Desktop) */}
        <nav className="nav-desktop-menu items-center gap-6 lg:gap-8">
          {navLinks.map((link) => {
            const active = isLinkActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-[14px] uppercase tracking-[0.12em] transition-all duration-300 py-1 relative group/link font-medium ${
                  active
                    ? "text-[var(--jamun-royal)] font-bold"
                    : "text-[var(--muted-slate-purple)] hover:text-[var(--jamun-royal)]"
                }`}
              >
                <span>{link.name}</span>
                <span
                  className={`absolute -bottom-1 left-0 right-0 h-[1.5px] bg-[var(--jamun-royal)] transition-transform duration-300 origin-left ${
                    active ? "scale-x-100" : "scale-x-0 group-hover/link:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* 3. RIGHT ACTIONS: Cart & Mobile Menu */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Quick Track link (Desktop) */}
          <Link
            href="/track-order"
            className="hidden lg:inline-flex text-[11px] uppercase tracking-[0.15em] font-semibold text-[var(--muted-slate-purple)] hover:text-[var(--jamun-royal)] px-3 py-1.5 transition-colors"
          >
            Track Order
          </Link>

          {/* Minimalist Luxury Cart Button */}
          <button
            onClick={openCartDrawer}
            className="relative flex items-center gap-2 text-[var(--jamun-royal)] hover:text-[var(--deep-plum)] px-3.5 py-2 rounded-full border border-transparent hover:border-[#E8E1D7] bg-white/60 hover:bg-white transition-all text-xs font-semibold uppercase tracking-wider"
            aria-label="Open Shopping Bag"
          >
            <svg
              className="w-4 h-4 text-[var(--jamun-royal)]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            <span className="text-xs font-medium tracking-widest">Bag</span>
            {mounted && totalItemsCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[var(--jamun-royal)] text-white text-[10px] flex items-center justify-center font-bold">
                {totalItemsCount}
              </span>
            )}
          </button>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="nav-mobile-toggle p-2 text-[var(--jamun-royal)] rounded-full hover:bg-white/80 transition-colors"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>

      {/* 4. Mobile Drawer Overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 mx-auto max-w-6xl rounded-3xl bg-[#FAF8F5]/98 backdrop-blur-2xl border border-[#E8E1D7] px-6 py-6 animate-in slide-in-from-top-3 duration-300 shadow-[0_16px_45px_rgba(35,15,56,0.09)]">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`text-[15px] tracking-wide py-3 px-4 rounded-xl transition-all flex items-center justify-between font-sans ${
                    active
                      ? "bg-[var(--jamun-royal)] text-white font-bold"
                      : "text-[var(--jamun-midnight)] hover:bg-white"
                  }`}
                >
                  <span>{link.name}</span>
                  {active && <span className="text-xs">✦</span>}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-[#E8E1D7] flex items-center justify-between text-xs text-[var(--muted-slate-purple)] px-2">
              <span className="font-semibold text-[var(--jamun-royal)]">Pure Ayurvedic Formula</span>
              <Link
                href="/track-order"
                onClick={() => setIsMobileMenuOpen(false)}
                className="underline text-[var(--jamun-royal)] font-bold"
              >
                Track Order →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
