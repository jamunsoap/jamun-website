import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { PageWrapper, Section, Grid, SectionHeader } from "@/components/layout";
import { Button } from "@/components/ui/Button";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

export const metadata: Metadata = {
  title: "The Jamun Soap Story | Pure Botanical Skincare",
  description:
    "Discover why Jamun Soap was born. We transform your daily bath into a healing skincare ritual with our natural Jamun soap enriched with Sandalwood, Goat Milk, and Rice.",
  keywords: [
    "The Jamun Soap Story",
    "About Jamun Soap",
    "Natural skincare ritual",
    "organic bath products",
    "cruelty-free natural soap",
    "botanical skincare",
  ],
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "The Jamun Soap Story | Pure Botanical Skincare",
    description: "Discover why Jamun Soap was born. We transform your daily bath into a healing skincare ritual.",
    type: "website",
    locale: "en_IN",
  },
};

// Premium Custom SVG Icons for Values
const LeafIcon = () => (
  <svg className="w-6 h-6 text-[#39770A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 2C12 2 13.5 7.5 17.5 9.5C21.5 11.5 22 15 20 18C18 21 14 22 12 22M12 2c0 0-1.5 5.5-5.5 7.5C2.5 11.5 2 15 4 18c2 3 6 4 8 4" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 22V8" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const SearchIcon = () => (
  <svg className="w-6 h-6 text-[#67308C]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <circle cx="11" cy="11" r="8" strokeLinecap="round" strokeLinejoin="round"/>
    <line x1="21" y1="21" x2="16.65" y2="16.65" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const HeartIcon = () => (
  <svg className="w-6 h-6 text-[#6B205D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

// Leaf background motif for values cards
const CardLeafPattern = () => (
  <svg
    viewBox="0 0 100 100"
    fill="currentColor"
    className="absolute -right-4 -bottom-4 w-20 h-20 text-[#D0B1D4] opacity-[0.05] group-hover:opacity-[0.12] transition-opacity duration-300 pointer-events-none "
  >
    <path d="M10 90C30 70 60 50 80 10C75 30 55 55 10 90Z" />
    <path d="M10 90C45 60 65 35 80 10" stroke="currentColor" strokeWidth="0.8" />
  </svg>
);

export default function AboutPage() {
  const philosophyItems = [
    {
      icon: <LeafIcon />,
      title: "Nature First",
      description: "We source pure, nutrient-rich botanicals directly inspired by nature to nourish your skin without synthetic shortcuts.",
      textColor: "text-[#39770A]"
    },
    {
      icon: <SearchIcon />,
      title: "Ingredient Transparency",
      description: "You deserve to know what goes on your skin. Every ingredient in our formula is chosen with intention—no hidden fillers.",
      textColor: "text-[#67308C]"
    },
    {
      icon: <HeartIcon />,
      title: "Everyday Self-Care",
      description: "Transforming your daily bath into a soothing, mindful ritual that leaves your skin feeling calm, fresh, and cared for.",
      textColor: "text-[#6B205D]"
    },
  ];

  return (
    <PageWrapper>
      {/* 1. Redesigned Asymmetric Editorial Hero Section */}
      <Section type="hero" className="relative !pt-10 sm:!pt-12 md:!pt-14 lg:!pt-16">
        <Grid cols={2} gap="section" className="items-center max-w-6xl mx-auto">
          {/* Left Column: Hero Text Content */}
          <div className="flex flex-col justify-center text-left space-y-5 pr-0 lg:pr-6">
            <span className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#6B205D] font-sans">
              OUR JOURNEY
            </span>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[42px] text-[var(--jamun-royal)] font-serif font-normal leading-[1.15] tracking-[-0.02em]">
              The Jamun Soap Story
            </h1>
            
            <p className="font-serif italic text-[20px] sm:text-[22px] text-[var(--jamun-berry)] border-l-2 border-[#DFB2B8] pl-3.5 py-0.5 leading-relaxed font-medium">
              &ldquo;Beauty does not begin in the mirror, it begins with nature—refined by care.&rdquo;
            </p>

            <p className="text-sm sm:text-base text-[var(--jamun-midnight)] leading-relaxed">
              Every single day, your skin goes through water, friction, and environmental exposure. At Jamun Soap, we believe your daily bath is the most powerful skincare moment of your day. We are here to transform your routine by bringing active, nutrient-dense botanical ingredients into your daily bath.
            </p>
          </div>

          {/* Right Column: Premium Framed Product Story Visual (Organic Leaf Shape) */}
          <div className="relative w-full rounded-[80px_20px_80px_20px] overflow-hidden shadow-[0_12px_36px_rgba(57,25,89,0.06)] border border-[#D0B1D4]/45 aspect-[1448/1086] group">
            <OptimizedImage
              src="/images/open-box-soap.png"
              alt="Jamun Soap — Premium Lifestyle Natural Skincare Bar"
              fill
              priority
              preset="gallery"
              className="object-cover w-full h-full"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[var(--jamun-midnight)]/30 via-transparent to-transparent pointer-events-none" />
            
            {/* Elegant Floating Badge */}
            <span className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold text-[#391959] border border-white/90 shadow-sm tracking-wide">
              🌱 Natural Extraction
            </span>
          </div>
        </Grid>
      </Section>

      {/* 1b. Why Jamun Soap Was Born Section */}
      <Section type="normal" className="bg-[#FAF8F5] border-t border-[#D0B1D4]/20">
        <Grid cols={2} gap="section" className="items-center max-w-6xl mx-auto">
          {/* Left Column: Image */}
          <div className="relative w-full rounded-[20px_80px_20px_80px] overflow-hidden shadow-[0_12px_36px_rgba(57,25,89,0.06)] border border-[#D0B1D4]/45 aspect-[1402/1122] group order-2 md:order-1">
            <OptimizedImage
              src="/images/soap-info.png"
              alt="Why Jamun Soap Was Born"
              fill
              preset="gallery"
              className="object-cover w-full h-full"
            />
          </div>

          {/* Right Column: Text */}
          <div className="flex flex-col justify-center text-left space-y-5 pl-0 lg:pl-6 order-1 md:order-2">
            <span className="text-[13px] font-bold uppercase tracking-[0.25em] text-[#39770A] font-sans">
              THE APOTHECARY ADVANTAGE
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] text-[var(--jamun-royal)] font-serif font-normal leading-[1.15] tracking-[-0.02em]">
              Why Jamun Soap Was Born
            </h2>
            <p className="text-sm sm:text-base text-[var(--jamun-midnight)] leading-relaxed font-sans">
              We noticed a gap that no one was talking about: daily bathing with regular soaps was harming the skin instead of healing it. What if skincare didn't start after the shower, but right in it? This simple question became our foundation. Jamun Soap was born out of a desire to bring pure goodness into modern routines. Our signature <strong>Natural Jamun Soap</strong> is anchored to the idea of repairing long-term skin damage, transforming a harsh routine into a healing ritual.
            </p>
          </div>
        </Grid>
      </Section>

      {/* 2. OUR VALUES Section */}
      <Section type="normal" className="bg-[var(--background)]">
        <SectionHeader
          tag="OUR VALUES"
          title="Our Core Philosophy"
          align="left"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto items-stretch">
          {philosophyItems.map((item, index) => (
            <div
              key={index}
              className="group relative border border-[#D0B1D4]/45 bg-[var(--card)] p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-[0_12px_24px_rgba(57,25,89,0.06)] hover:border-[#67308C] rounded-[32px_12px_32px_12px] overflow-hidden"
            >
              <CardLeafPattern />
              <div>
                <div className="w-12 h-12 rounded-full bg-[#F3EBF5] flex items-center justify-center mb-5 shadow-inner transition-all duration-300">
                  {item.icon}
                </div>
                <h3 className="text-lg font-serif font-semibold text-[var(--jamun-royal)] mb-2 transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--muted-slate-purple)] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 3. The Craftsmanship Section */}
      <Section type="normal" className="bg-[#FAF7FC]/50 border-t border-[#D0B1D4]/20 relative overflow-hidden">
        {/* Subtle background abstract shape */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-[#F3EBF5] to-transparent rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        
        <div className="max-w-6xl mx-auto relative z-10">
            <SectionHeader
              tag="THE CRAFTSMANSHIP"
              title="How It's Made"
              subtitle="We believe true luxury cannot be mass-produced. Every bar of Jadui Jamun is a result of patience, precision, and a deep respect for traditional apothecary methods."
              align="left"
            />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
            {/* Connecting line for desktop timeline effect */}
            <div className="hidden md:block absolute top-[28px] left-[15%] right-[15%] h-[1px] bg-gradient-to-r from-transparent via-[#D0B1D4] to-transparent" />
            
            {[
              {
                step: "01",
                title: "Ethical Sourcing",
                desc: "We handpick nutrient-dense Jamun and pure Sandalwood, ensuring only the highest grade botanicals make it into our apothecary."
              },
              {
                step: "02",
                title: "Small Batch Blending",
                desc: "Ingredients are cold-blended in small batches with fresh Goat Milk and Rice extract to preserve their active healing properties."
              },
              {
                step: "03",
                title: "Patience & Curing",
                desc: "Each bar is naturally cured for weeks. This traditional process ensures a dense, long-lasting soap that produces a rich, creamy lather."
              }
            ].map((craft, i) => (
              <div key={i} className="relative flex flex-col items-center text-center group">
                {/* Number Circle */}
                <div className="w-14 h-14 rounded-full bg-white border border-[#D0B1D4] text-[var(--jamun-royal)] font-serif font-bold text-xl flex items-center justify-center relative z-10 shadow-sm group-hover:bg-[var(--jamun-royal)] group-hover:text-white group-hover:border-[var(--jamun-royal)] transition-all duration-300">
                  {craft.step}
                </div>
                {/* Content */}
                <h3 className="mt-6 mb-3 text-lg font-serif font-semibold text-[var(--jamun-royal)]">
                  {craft.title}
                </h3>
                <p className="text-sm text-[var(--muted-slate-purple)] leading-relaxed max-w-[280px]">
                  {craft.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* 4. Redesigned Make Your Daily Bath A Natural Skincare Ritual Section */}
      <Section type="normal" className="bg-[var(--background)]">
        <div className="w-full rounded-[32px_12px_32px_12px] bg-[#1F0F2E] text-white py-8 px-6 sm:py-8 sm:px-10 text-center shadow-[0_10px_30px_rgba(31,15,46,0.12)] relative overflow-hidden max-w-4xl mx-auto">
          {/* Subtle floral watermark effect */}
          <div className="absolute inset-0 bg-[#391959]/10 pointer-events-none" />
          
          <div className="relative z-10 flex flex-col items-center max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] text-white mb-2 font-serif font-normal leading-[1.15] tracking-[-0.02em]">
              Make Your Daily Bath A Natural Skincare Ritual
            </h2>
            <p className="text-sm sm:text-[16px] text-white/90 mb-5 leading-relaxed max-w-xl font-sans">
              Experience the healing blend of Jamun, Sandalwood, Goat Milk &amp; Rice. 100% natural care for your daily bath.
            </p>
            
            <div className="flex flex-col items-center gap-5 w-full">
              <Link href="/product/jadui-jamun-soap" className="w-full sm:w-auto">
                <Button
                  variant="secondary"
                  size="lg"
                  className="w-full sm:w-auto bg-white text-[var(--jamun-royal)] hover:bg-[#F3EBF5] font-semibold text-sm tracking-wide rounded-full px-8 py-3.5 h-12 shadow-lg hover:shadow-[0_8px_20px_rgba(255,255,255,0.25)] transition-all duration-300 border-none flex items-center justify-center cursor-pointer"
                >
                  SHOP JAMUN SOAP
                </Button>
              </Link>

              {/* 3 Trust Badges Row */}
              <div className="flex flex-wrap items-center justify-center gap-3 text-xs font-medium text-white/80 pt-4 border-t border-white/10 w-full max-w-md ">
                <span>🌿 100% Natural</span>
                <span>•</span>
                <span>✨ Visible Results</span>
                <span>•</span>
                <span>🐰 Cruelty-Free Care</span>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </PageWrapper>
  );
}
