"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "./Container";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

export const Footer: React.FC = () => {
  const pathname = usePathname();

  return (
    <footer className="relative bg-gradient-to-br from-[#330C59] via-[#200940] to-[#230740] text-[#FAF8F5] pt-10 overflow-hidden border-t border-[#E8E1D7]/15 selection:bg-[#702E96] selection:text-white">
      {/* Subtle Ambient Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-gradient-to-b from-[#3E165B]/20 to-transparent blur-3xl pointer-events-none" />

      <Container size="site" className="relative z-10">
        {/* 4 BALANCED SECTIONS WITH EXACT EQUAL VISUAL GAP SPACING (JUSTIFY-BETWEEN) */}
        <div className="flex flex-col sm:flex-row flex-wrap lg:flex-nowrap justify-between items-start gap-10 lg:gap-12 pb-14 w-full">
          
          {/* 1. SECTION 1: LOGO & 4-LINE BRAND DESCRIPTION */}
          <div className="flex flex-col gap-4 max-w-[280px] shrink-0">
            <Link
              href="/"
              onClick={(e) => {
                if (pathname === "/") {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }
              }}
              className="flex items-center gap-3 group w-fit"
            >
              <div className="relative w-10 h-10 rounded-full overflow-hidden transition-transform duration-300 group-hover:scale-105 flex items-center justify-center bg-white">
                <OptimizedImage
                  src={IMAGE_ASSETS.brandLogo.src}
                  alt={IMAGE_ASSETS.brandLogo.alt}
                  fill
                  sizes="40px"
                  className="object-contain p-1"
                />
              </div>
              <span className="font-serif font-semibold text-lg sm:text-xl tracking-[-0.02em] text-[#FAF8F5] group-hover:text-[#D8B0BA] transition-colors leading-none">
                Jadui Jamun
              </span>
            </Link>

            {/* Proper 4-line brand description */}
            <p className="text-[13px] text-[#FAF8F5]/80 leading-relaxed font-serif italic tracking-wide">
              Pure botanical antioxidant soap handcrafted with wild Jamun, Mysore Sandalwood, pure Goat Milk, and Rice. Naturally balances skin tone, clears pimples, and locks in moisture.
            </p>
          </div>

          {/* 2. SECTION 2: MENUS / QUICK NAVIGATION */}
          <div className="flex flex-col gap-4 min-w-[140px]">
            <h3 className="text-[14px] uppercase tracking-[0.16em] font-serif font-bold text-[#D8B0BA]">
              Navigation
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#FAF8F5]/80 font-medium">
              <li>
                <Link href="/" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/product/jadui-jamun-soap" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Shop Soap
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/track-order" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* 3. SECTION 3: LEGAL 4 LINKS */}
          <div className="flex flex-col gap-4 min-w-[150px]">
            <h3 className="text-[14px] uppercase tracking-[0.16em] font-serif font-bold text-[#D8B0BA]">
              Legal &amp; Policies
            </h3>
            <ul className="flex flex-col gap-3 text-sm text-[#FAF8F5]/80 font-medium">
              <li>
                <Link href="/privacy-policy" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link href="/shipping-policy" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link href="/refund-policy" className="hover:text-white hover:translate-x-1 inline-block transition-all duration-200">
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* 4. SECTION 4: CONNECT WITH US */}
          <div className="flex flex-col gap-4 max-w-[280px]">
            <h3 className="text-[14px] uppercase tracking-[0.16em] font-serif font-bold text-[#D8B0BA]">
              Connect With Us
            </h3>
            
            <div className="flex flex-col gap-3 text-sm text-[#FAF8F5]/80 font-medium font-sans">
              {/* Email Row */}
              <a
                href="mailto:support.jamunsoap@gmail.com"
                className="flex items-center gap-2.5 hover:text-white group transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#FAF8F5] text-white group-hover:text-[#160A24] flex items-center justify-center transition-all shrink-0">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <span className="break-all font-sans">support.jamunsoap@gmail.com</span>
              </a>

              {/* Mobile Phone Row */}
              <a
                href="tel:+918849764720"
                className="flex items-center gap-2.5 hover:text-white group transition-colors"
              >
                <span className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-[#FAF8F5] text-white group-hover:text-[#160A24] flex items-center justify-center transition-all shrink-0">
                  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </span>
                <span className="font-sans">+91 88497 64720</span>
              </a>
            </div>

            {/* Separate Social Icons Row: Instagram */}
            <div className="pt-2 flex items-center gap-3">
              {/* Instagram Icon Button */}
              <a
                href="https://instagram.com/jamunsoap.in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                title="Instagram"
                className="w-9 h-9 rounded-full bg-white text-[#E1306C] border border-[#FAF8F5]/15 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xs"
              >
                <svg className="w-4 h-4 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </a>

              {/* WhatsApp Icon Button */}
              <a
                href="https://wa.me/918849764720"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with us on WhatsApp"
                title="WhatsApp"
                className="w-9 h-9 rounded-full bg-white text-[#25D366] border border-[#FAF8F5]/15 flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-xs"
              >
                <svg className="w-4.5 h-4.5 fill-currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.705 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* 5. BOTTOM OF FOOTER: COPYRIGHT & MADE BY PORTFOLIO CREDIT */}
        <div className="py-7 border-t border-[#FAF8F5]/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#FAF8F5]/60 font-sans tracking-wide">
          <p>© {new Date().getFullYear()} Jadui Jamun. All rights reserved.</p>
          <p className="flex items-center gap-1.5 text-[#FAF8F5]/60">
            <span>Made by :</span>
            <a
              href="https://vijay-portfolio-website.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FAF8F5]/80 hover:text-white underline underline-offset-4 transition-colors"
            >
              vijay-katariya
            </a>
          </p>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
