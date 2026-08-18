import React from "react";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

/**
 * 🍇 JAMUN SOAP — Contact Hero Component (Server)
 * Redesigned as an asymmetric split layout to eliminate empty space.
 */
export const ContactHero: React.FC = () => {
  const floatingBadges = [
    { label: "WhatsApp Support", icon: "💬", position: "top-6 -left-3 sm:-left-5" },
    { label: "Order Assistance", icon: "📦", position: "bottom-12 -left-4 sm:-left-6" },
    { label: "Active 24/7 Care", icon: "🌿", position: "top-1/3 -right-3 sm:-right-5" },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center max-w-6xl mx-auto text-left">
      {/* Left Column: Heading and Pitch Content */}
      <div className="lg:col-span-7 flex flex-col justify-center space-y-4">
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#6B205D]">
          GET IN TOUCH
        </span>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl text-[var(--jamun-royal)] font-serif font-semibold leading-[1.15] tracking-[-0.01em]">
          Let&apos;s Connect with<br />
          Jamun Soap Support
        </h1>
        
        <p className="text-sm sm:text-base text-[var(--muted-slate-purple)] leading-relaxed max-w-lg">
          Have questions about our botanical ingredients, order status, or delivery updates? Our dedicated customer care support team is here to assist you at every step of your skincare journey.
        </p>
      </div>

      {/* Right Column: Premium Leaf-framed Lifestyle Image */}
      <div className="lg:col-span-5 relative w-full max-w-[420px] mx-auto lg:mx-0">
        <div className="relative w-full aspect-square rounded-[80px_20px_80px_20px] overflow-hidden shadow-[0_12px_36px_rgba(57,25,89,0.06)] border border-[#D0B1D4]/45 bg-[#F3EBF5]/40 group">
          <OptimizedImage
            src={IMAGE_ASSETS.contactLifestyle.src}
            alt={IMAGE_ASSETS.contactLifestyle.alt}
            fill
            priority
            preset="gallery"
            className="object-cover w-full h-full transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--jamun-midnight)]/30 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Floating Badges */}
        {floatingBadges.map((badge, index) => (
          <div
            key={index}
            className={`absolute ${badge.position} bg-white/95 backdrop-blur-md border border-[#D0B1D4]/45 px-3.5 py-1.5 rounded-full shadow-[0_6px_20px_rgba(57,25,89,0.06)] flex items-center gap-1.5 text-[11px] font-bold text-[#391959] select-none z-10 transition-all duration-300`}
          >
            <span>{badge.icon}</span>
            <span>{badge.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ContactHero;
