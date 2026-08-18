import React from "react";

export interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  size?: "site" | "narrow" | "full";
}

/**
 * 🍇 JAMUN SOAP — Global Container System Component
 * 
 * Strict Responsive Specification Rules:
 * - 1536px+ (2xl): max-width 1280px, padding-inline 32px
 * - 1280px–1535px (xl): max-width 1200px, padding-inline 32px
 * - 1024px–1279px (lg): Full width (100%), padding-inline 32px
 * - 768px–1023px (md): Full width (100%), padding-inline 24px
 * - 640px–767px (sm): Full width (100%), padding-inline 20px
 * - <640px (mobile): Full width (100%), padding-inline 20px
 */
export const Container: React.FC<ContainerProps> = ({
  children,
  className = "",
  size = "site",
}) => {
  const sizeClasses = {
    site: "w-full max-w-full xl:max-w-[1200px] 2xl:max-w-[1280px]",
    narrow: "w-full max-w-4xl",
    full: "w-full max-w-full",
  };

  return (
    <div
      className={`mx-auto px-5 md:px-6 lg:px-8 ${sizeClasses[size]} ${className}`}
    >
      {children}
    </div>
  );
};

export default Container;
