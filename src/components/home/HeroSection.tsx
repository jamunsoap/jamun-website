import React from "react";
import { Section } from "@/components/layout/Section";
import { Grid } from "@/components/layout/Grid";
import { HeroContent } from "./HeroContent";
import { HeroVisual } from "./HeroVisual";

/**
 * 🍇 JAMUN SOAP — Hero Section Component
 * 
 * Main Split Hero Landing Experience:
 * - Desktop: 50% Content / 50% Visual split (64px gap)
 * - Mobile: Product Image (Visual) renders first, followed by Content
 */
export const HeroSection: React.FC = () => {
  return (
    <Section type="hero" className="relative !pt-10 sm:!pt-12 md:!pt-14 lg:!pt-16">
      <Grid cols={2} gap="section" className="items-center">
        <HeroContent />
        <HeroVisual />
      </Grid>
    </Section>
  );
};

export default HeroSection;
