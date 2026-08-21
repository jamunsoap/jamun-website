import React from "react";
import { Container } from "@/components/layout/Container";
import { Section } from "@/components/layout/Section";

const badges = [
  { icon: "🍃", title: "100% Plant Actives" },
  { icon: "🔬", title: "Dermatologically Tested" },
  { icon: "🫧", title: "Cold-Pressed Jamun" },
  { icon: "🐰", title: "Cruelty-Free & Vegan" },
  { icon: "📦", title: "Free Shipping Over ₹449" },
];

export const TrustBadges: React.FC = () => {
  return (
    <Section containerized={false} className="bg-[#FAF8F5] border-y border-[#E8E1D7] overflow-hidden ">
      {/* Desktop: clean minimalist 5-hallmark row */}
      <Container size="full" className="px-12 md:px-16 max-w-[1440px]">
        <div className="hidden lg:flex justify-between w-full">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-xl p-2 rounded-full bg-white border border-[#E8E1D7] shadow-2xs">
                {badge.icon}
              </span>
              <div className="flex flex-col justify-center">
                <span className="text-xs font-semibold uppercase tracking-[0.1em] text-[var(--jamun-royal)] whitespace-nowrap">
                  {badge.title}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Tablet: 3-column wrap */}
        <div className="hidden md:grid lg:hidden grid-cols-3 gap-6">
          {badges.map((badge, idx) => (
            <div key={idx} className="flex items-center gap-3">
              <span className="text-lg p-2 rounded-full bg-white border border-[#E8E1D7]">
                {badge.icon}
              </span>
              <div className="flex flex-col justify-center">
                <span className="text-xs font-semibold tracking-wider text-[var(--jamun-royal)] whitespace-nowrap">
                  {badge.title}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Mobile: smooth marquee */}
      <div className="md:hidden relative w-full overflow-hidden">
        <div className="flex animate-marquee gap-6 w-max px-4">
          {[...badges, ...badges].map((badge, index) => (
            <div
              key={index}
              className="flex items-center gap-2.5 px-4 py-2 rounded-full bg-white border border-[#E8E1D7] shadow-2xs shrink-0"
            >
              <span className="text-sm">{badge.icon}</span>
              <span className="text-xs font-medium text-[var(--jamun-royal)] whitespace-nowrap">
                {badge.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default TrustBadges;
