import React from "react";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, helperText, leftIcon, rightIcon, className = "", id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-xs font-semibold uppercase tracking-wider text-[var(--jamun-midnight)]">
            {label}
          </label>
        )}
        <div className="relative flex items-center">
          {leftIcon && <div className="absolute left-3.5 text-[var(--muted-slate-purple)] pointer-events-none">{leftIcon}</div>}
          <input
            id={inputId}
            ref={ref}
            className={`w-full bg-[var(--soft-lilac-mist)] border-1.5 border-[var(--jamun-lilac)] rounded-xl px-4 py-3 text-sm text-[var(--jamun-midnight)] placeholder-[var(--muted-slate-purple)] transition-all duration-200 focus:outline-none focus:bg-white focus:border-[var(--jamun-royal)] focus:ring-2 focus:ring-[var(--jamun-royal)]/15 min-h-[44px] ${
              leftIcon ? "pl-10" : ""
            } ${rightIcon ? "pr-10" : ""} ${error ? "border-red-500 focus:border-red-500 focus:ring-red-200" : ""} ${className}`}
            {...props}
          />
          {rightIcon && <div className="absolute right-3.5 text-[var(--muted-slate-purple)]">{rightIcon}</div>}
        </div>
        {error && <span className="text-xs font-medium text-red-600">{error}</span>}
        {!error && helperText && <span className="text-xs text-[var(--muted-slate-purple)]">{helperText}</span>}
      </div>
    );
  }
);

Input.displayName = "Input";
