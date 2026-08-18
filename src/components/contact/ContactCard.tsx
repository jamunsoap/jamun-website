import React from "react";

interface ContactCardProps {
  icon: React.ReactNode;
  heading: string;
  value: string;
  href: string;
  description: string;
  responseBadge: string;
  ariaLabel: string;
  isWhatsApp?: boolean;
}

/**
 * 🍇 JAMUN SOAP — Contact Option Card Component (Server)
 * Styled as an organic asymmetric capsule with dynamic hover shadow matching platform tones.
 */
export const ContactCard: React.FC<ContactCardProps> = ({
  icon,
  heading,
  value,
  href,
  description,
  responseBadge,
  ariaLabel,
  isWhatsApp = false,
}) => {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      aria-label={ariaLabel}
      className={`group flex flex-col items-start p-7 sm:p-8 rounded-[40px_16px_40px_16px] bg-[var(--card)] border border-[#D0B1D4]/45 transition-all duration-500 cursor-pointer w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#391959]/40 min-h-[240px] relative overflow-hidden ${
        isWhatsApp
          ? "hover:shadow-[0_15px_35px_rgba(37,211,102,0.12)] hover:border-[#25D366]/40"
          : "hover:shadow-[0_15px_35px_rgba(103,48,140,0.12)] hover:border-[#67308C]/40"
      }`}
    >
      {/* Decorative leaf watermark */}
      <svg
        viewBox="0 0 100 100"
        fill="currentColor"
        className="absolute -right-4 -bottom-4 w-20 h-20 text-[#D0B1D4] opacity-[0.04] group-hover:opacity-[0.10] transition-opacity duration-300 pointer-events-none select-none"
      >
        <path d="M10 90C30 70 60 50 80 10C75 30 55 55 10 90Z" />
        <path d="M10 90C45 60 65 35 80 10" stroke="currentColor" strokeWidth="0.8" />
      </svg>

      {/* Icon Badge container */}
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 border shadow-xs transition-colors duration-300 ${
        isWhatsApp
          ? "bg-[#E8F8F0] border-[#25D366]/20 group-hover:bg-[#25D366]/10"
          : "bg-[#F3EBF5] border-[#D0B1D4]/30 group-hover:bg-[#F3EBF5]/80"
      }`}>
        {icon}
      </div>

      {/* Heading */}
      <h3 className="text-lg font-serif font-semibold text-[#391959] mb-1.5 leading-snug">
        {heading}
      </h3>

      {/* Clickable Value Pill */}
      <span className={`inline-flex items-center px-4 py-1.5 rounded-full text-xs font-bold border transition-colors mb-3 max-w-full truncate ${
        isWhatsApp
          ? "bg-[#E8F8F0] text-[#075E54] border-[#25D366]/20 group-hover:border-[#25D366]"
          : "bg-[#FAF7FC] text-[#391959] border-[#D0B1D4]/45 group-hover:border-[#67308C]"
      }`}>
        {value}
      </span>

      {/* Description */}
      <p className="text-[13px] text-[#5F5266] leading-relaxed mb-5">
        {description}
      </p>

      {/* Response Badge */}
      <span className="mt-auto inline-flex items-center bg-[#FAF7FC] text-[#5F5266] text-[10.5px] font-bold px-3 py-1 rounded-full border border-[#D0B1D4]/30">
        {responseBadge}
      </span>
    </a>
  );
};

export default ContactCard;
