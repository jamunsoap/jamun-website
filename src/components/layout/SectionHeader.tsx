import React from "react";

export interface SectionHeaderProps {
  tag?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  reveal?: boolean;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  tag,
  title,
  subtitle,
  align = "left",
  reveal = false,
  className = "",
}) => {
  return (
    <div
      className={`flex flex-col mb-12 sm:mb-16 ${reveal ? "reveal" : ""} ${
        align === "center" ? "text-center items-center mx-auto" : "text-left items-start"
      } w-full max-w-none ${className}`}
    >
      {tag && (
        <span className="text-[13px] font-bold uppercase tracking-[0.25em] text-[var(--jamun-royal)] mb-2.5 block font-sans">
          {tag}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] text-[var(--jamun-royal)] font-serif font-normal leading-[1.15] tracking-[-0.02em]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm sm:text-[16px] text-[var(--muted-slate-purple)] mt-3.5 leading-relaxed font-sans">
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
