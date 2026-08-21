"use client";

import React, { useState, useEffect } from "react";

export interface PageWrapperProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * 🍇 JAMUN SOAP — Standard Page Wrapper Component
 * 
 * Enforces vertical structural layout, correct footer sticky alignment (min-h-screen),
 * and standard flex layouts across all D2C pages.
 * Includes a professional page fade-in transition on route navigation.
 */
export const PageWrapper: React.FC<PageWrapperProps> = ({
  children,
  className = "",
}) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Instantly scroll to top on page navigation
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    
    // Small delay ensures browser registers the transition from 0 to 1
    const timer = setTimeout(() => setMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`flex-1 flex flex-col w-full relative overflow-x-hidden transition-opacity duration-500 ease-out ${
        mounted ? "opacity-100" : "opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default PageWrapper;
