import React from "react";

export interface GridProps {
  children: React.ReactNode;
  cols?: 1 | 2 | 3 | 4;
  mobileCols?: 1 | 2;
  gap?: "small" | "medium" | "large" | "section" | "none";
  className?: string;
}

/**
 * 🍇 JAMUN SOAP — Standard Grid Component
 * 
 * Specs:
 * - Two Column Layout (Hero, Product detail, Checkout):
 *   Desktop: repeat(2, 1fr) with 64px gap, Mobile: 1fr
 * - Three/Four Column Layout (Ingredients, Benefits, Footer):
 *   Desktop: repeat(3/4, 1fr), Mobile: 1fr
 * - Gaps: Small (16px), Medium (24px), Large (32px), Section (64px-96px)
 */
export const Grid: React.FC<GridProps> = ({
  children,
  cols = 3,
  mobileCols = 1,
  gap = "medium",
  className = "",
}) => {
  // Mobile columns mapping
  const mobileColsClass = mobileCols === 2 ? "grid-cols-2" : "grid-cols-1";

  // Desktop/Tablet columns mapping
  const desktopColsClass = {
    1: "md:grid-cols-1",
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-2 lg:grid-cols-4",
  }[cols];

  // Gaps mapping
  const gapClass = {
    small: "gap-4", // 16px
    medium: "gap-6", // 24px
    large: "gap-8", // 32px
    section: "gap-8 md:gap-16 lg:gap-[96px]", // 64px-96px gap
    none: "gap-0",
  }[gap];

  return (
    <div
      className={`grid ${mobileColsClass} ${desktopColsClass} ${gapClass} ${className}`}
    >
      {children}
    </div>
  );
};

export default Grid;
