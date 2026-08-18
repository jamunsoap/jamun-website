import React from "react";

export interface LoaderProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export const Loader: React.FC<LoaderProps> = ({ size = "md", className = "" }) => {
  const sizeClasses = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-3",
    lg: "w-12 h-12 border-4",
  };

  return (
    <div
      className={`inline-block rounded-full border-solid border-[var(--jamun-royal)] border-t-transparent animate-spin ${sizeClasses[size]} ${className}`}
      role="status"
      aria-label="Loading..."
    >
      <span className="sr-only">Loading...</span>
    </div>
  );
};

export const SkeletonLoader: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div
      className={`bg-gradient-to-r from-[var(--soft-lilac-mist)] via-white to-[var(--soft-lilac-mist)] bg-[length:200%_100%] animate-pulse rounded-xl ${className}`}
    />
  );
};
