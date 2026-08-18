import React from "react";
import { Loader } from "@/components/ui/Loader";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "gold";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth = false,
  className = "",
  disabled,
  ...props
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-full transition-all duration-300 touch-target focus:outline-none focus:ring-2 focus:ring-[var(--jamun-royal)] focus:ring-offset-2 active:scale-95 disabled:opacity-60 disabled:pointer-events-none disabled:transform-none";

  const sizeStyles = {
    sm: "px-4 py-2 text-xs min-h-[38px]",
    md: "px-6 py-3 text-sm md:text-base min-h-[44px]",
    lg: "px-8 py-4 text-base md:text-lg min-h-[52px]",
  };

  const variantStyles = {
    primary: "gradient-jamun-bg text-white shadow-[var(--shadow-jamun-subtle)] hover:shadow-[var(--shadow-jamun-hover)] hover:-translate-y-0.5",
    secondary: "bg-white text-[var(--jamun-royal)] border-2 border-[var(--jamun-royal)] hover:bg-[var(--soft-lilac-mist)] hover:-translate-y-0.5",
    outline: "bg-transparent text-[var(--jamun-royal)] border border-[var(--jamun-lilac)] hover:bg-[var(--soft-lilac-mist)]",
    ghost: "bg-transparent text-[var(--jamun-royal)] hover:bg-[var(--soft-lilac-mist)]",
    gold: "gradient-gold-accent text-white shadow-md hover:shadow-lg hover:-translate-y-0.5",
  };

  const widthStyle = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${widthStyle} ${className}`}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <Loader size="sm" className="mr-2 border-white border-t-transparent" />
      ) : (
        leftIcon && <span className="mr-2">{leftIcon}</span>
      )}
      <span>{children}</span>
      {!isLoading && rightIcon && <span className="ml-2">{rightIcon}</span>}
    </button>
  );
};
