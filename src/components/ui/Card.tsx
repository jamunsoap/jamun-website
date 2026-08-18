import React from "react";

export interface CardProps {
  children: React.ReactNode;
  variant?: "standard" | "glass" | "darkGlass";
  hoverLift?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  variant = "standard",
  hoverLift = true,
  className = "",
  onClick,
}) => {
  const variantStyles = {
    standard: "bg-[var(--card)] border border-[var(--jamun-lilac)] shadow-[var(--shadow-jamun-card)]",
    glass: "glass-card",
    darkGlass: "glass-card-dark text-white",
  };

  const hoverStyle = hoverLift ? "hover:shadow-[var(--shadow-jamun-hover)] hover:border-[var(--jamun-berry)] transition-all duration-300" : "";

  return (
    <div
      onClick={onClick}
      className={`rounded-[20px] p-6 ${variantStyles[variant]} ${hoverStyle} ${className} ${onClick ? "cursor-pointer" : ""}`}
    >
      {children}
    </div>
  );
};
