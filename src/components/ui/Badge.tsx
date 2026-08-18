import React from "react";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "jamun" | "gold" | "green" | "outline";
  icon?: React.ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = "jamun",
  icon,
  className = "",
}) => {
  const variantStyles = {
    jamun: "bg-[var(--soft-lilac-mist)] text-[var(--jamun-royal)] border border-[var(--jamun-lilac)]",
    gold: "bg-gradient-to-r from-[#FFF9E6] to-[#F2DDD0] text-[var(--jamun-royal)] border border-[#E6C280]",
    green: "bg-[#EAF5E4] text-[var(--botanical-leaf-green)] border border-[var(--botanical-leaf-green)]/30",
    outline: "bg-transparent text-[var(--jamun-royal)] border border-[var(--jamun-royal)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide ${variantStyles[variant]} ${className}`}
    >
      {icon && <span>{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
