import React from "react";
import { Container } from "./Container";

export interface SectionProps {
  children: React.ReactNode;
  type?: "hero" | "normal" | "small";
  containerized?: boolean;
  className?: string;
  id?: string;
  style?: React.CSSProperties;
}

/**
 * 🍇 JAMUN SOAP — Standard Section Wrapper Component
 * 
 * Strict Breakpoint Padding System:
 * - 1536px+ (2xl): Hero 120px, Normal 96px
 * - 1280px–1535px (xl): Hero 120px, Normal 96px
 * - 1024px–1279px (lg): Hero 96px, Normal 80px
 * - 768px–1023px (md): Hero 80px, Normal 72px
 * - 640px–767px (sm): Hero 72px, Normal 64px
 * - <640px (mobile): Hero 64px, Normal 56px
 */
export const Section: React.FC<SectionProps> = ({
  children,
  type = "normal",
  containerized = true,
  className = "",
  id,
  style,
}) => {
  const paddingClasses = {
    hero: "py-[40px]",
    normal: "py-[40px]",
    small: "py-[40px]",
  };

  const innerContent = containerized ? (
    <Container>{children}</Container>
  ) : (
    children
  );

  return (
    <section
      id={id}
      style={style}
      className={`w-full relative overflow-hidden ${paddingClasses[type]} ${className}`}
    >
      {innerContent}
    </section>
  );
};

export default Section;
