import React from "react";
import Link from "next/link";
import { Section } from "@/components/layout/Section";
import { Grid } from "@/components/layout/Grid";
import { OptimizedImage } from "@/components/ui/OptimizedImage";
import { IMAGE_ASSETS } from "@/lib/images";

export const BrandIntroduction: React.FC = () => {
  return (
    <Section type="normal" className="bg-[#FAF8F5]">
      <Grid cols={2} gap="large" className="items-center max-w-6xl mx-auto">
        {/* Left Side: Editorial Lifestyle Media */}
        <div className="relative w-full rounded-[28px] overflow-hidden shadow-[0_16px_40px_rgba(35,15,56,0.06)] border border-[#E8E1D7] aspect-[1402/1122] group">
          <OptimizedImage
            src={IMAGE_ASSETS.aboutStory.src}
            alt={IMAGE_ASSETS.aboutStory.alt}
            fill
            preset="gallery"
            className="object-cover w-full h-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#160A24]/40 via-transparent to-transparent pointer-events-none" />
          
          {/* Subtle floating hallmark */}
          <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 bg-white/90 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 rounded-full border border-[#E8E1D7] shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[var(--botanical-leaf-green)] shrink-0" />
            <span className="text-[9px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.15em] text-[var(--jamun-royal)] whitespace-nowrap">
              Traditional Cold-Process
            </span>
          </div>
        </div>

        {/* Right Side: Editorial Narrative Story */}
        <div className="flex flex-col justify-center text-left space-y-6 lg:pl-6">
          <div>
            <span className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.25em] text-[var(--jamun-royal)] mb-2 block">
              The Philosophy
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-[42px] text-[var(--jamun-royal)] font-serif font-normal leading-[1.12] tracking-[-0.02em]">
              Rooted in Nature, <br className="hidden sm:block" /> Perfected by Science
            </h2>
          </div>

          <p className="font-serif italic text-lg sm:text-xl text-[var(--deep-plum)] border-l-2 border-[#D8B0BA] pl-4 py-1 leading-relaxed">
            &ldquo;Every bar represents a mindful pause — transforming everyday cleansing into a sacred botanical restoration.&rdquo;
          </p>

          <div className="text-sm sm:text-base text-[var(--muted-slate-purple)] leading-relaxed space-y-4 font-sans">
            <p>
              In an era dominated by synthetic additives and harsh surfactants, Jadui Jamun revives the ancient discipline of slow cold-curing. We infuse wild Indian Blackberry extract with rich natural antioxidants, calming Sandalwood, and fatty-acid rich Goat Milk.
            </p>
            <p>
              The result is a dense, creamy lather that balances the dermal microbiome, eliminates stubborn environmental impurities, and leaves the skin calm and luminous.
            </p>
          </div>

          <div className="pt-2 flex justify-center w-full">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 h-11 px-7 rounded-full bg-[var(--jamun-royal)] text-[#FAF8F5] text-xs uppercase tracking-[0.16em] font-semibold transition-all duration-300 hover:bg-gradient-to-r hover:from-[var(--jamun-berry)] hover:to-[var(--jamun-royal)] hover:shadow-[0_8px_25px_rgba(107,32,93,0.35)] hover:-translate-y-0.5"
            >
              <span>Explore Our Story</span>
              <span>→</span>
            </Link>
          </div>
        </div>
      </Grid>
    </Section>
  );
};

export default BrandIntroduction;
