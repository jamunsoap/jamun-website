import React from "react";
import type { Metadata } from "next";
import { PageWrapper } from "@/components/layout/PageWrapper";
import { Section } from "@/components/layout/Section";
import ContactHero from "@/components/contact/ContactHero";
import ContactOptions from "@/components/contact/ContactOptions";
import ContactForm from "@/components/contact/ContactForm";
import OrderSupportBanner from "@/components/contact/OrderSupportBanner";

/**
 * SEO Metadata — Server-rendered (not "use client" for SEO performance)
 */
export const metadata: Metadata = {
  title: "Contact Us | Jamun Soap Customer Care & Support",
  description:
    "Have questions about Jamun Soap or your order? Contact our customer care team via email at support.jamunsoap@gmail.com or WhatsApp for quick support.",
  keywords: [
    "Jamun Soap customer care",
    "contact Jamun Soap",
    "natural skincare query",
    "track order support",
    "shipping assistance",
    "skincare support India",
  ],
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact Us | Jamun Soap Customer Care & Support",
    description: "Have questions about Jamun Soap or your order? Contact our customer care team via email or WhatsApp.",
    type: "website",
    locale: "en_IN",
  },
};

/**
 * 🍇 JAMUN SOAP — Redesigned Contact Us Page (/contact)
 * 
 * PAGE IS A SERVER COMPONENT for optimal SEO performance.
 * Interactivity is handled via the separate Client component ContactForm.tsx.
 * 
 * Redesigned Flow:
 * 1. ContactHero (Editorial header + Lifestyle Image with floating badges)
 * 2. ContactOptions (Email + WhatsApp cards with hover effects & lilac border)
 * 3. ContactForm Split Area (60% Form / 40% Support Sidebar)
 * 4. OrderSupportBanner (Warm Sandalwood Background #F2DDD0 banner)
 */
export default function ContactPage() {
  return (
    <PageWrapper>
      {/* 1. Hero — Editorial Split Layout with Framed Image */}
      <Section type="hero" className="bg-gradient-to-b from-[#FAF7FC]/50 to-white">
        <ContactHero />
      </Section>

      {/* 2. Direct Support Cards (Redesigned Email & WhatsApp) */}
      <Section type="small" className="bg-[#FAF7FC]/45 border-y border-[#D0B1D4]/30">
        <ContactOptions />
      </Section>

      {/* 3. Form & Help Split Area (Leaf Form Card / Lilac Sidebar) */}
      <Section type="normal" className="bg-[var(--background)]">
        <ContactForm />
      </Section>

      {/* 4. Order Support Banner (Pure White Parent Background so Sandalwood card pops) */}
      <Section type="small" className="bg-[var(--background)] border-t border-[#D0B1D4]/30">
        <OrderSupportBanner />
      </Section>
    </PageWrapper>
  );
}
