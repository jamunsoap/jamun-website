import React from "react";

/**
 * 🍇 JAMUN SOAP — Social Connect Section (Server)
 * Replaces redundant footer brand bar.
 * Shows Instagram & WhatsApp follow CTA.
 */
const SocialConnect: React.FC = () => {
  const socials = [
    {
      label: "Instagram",
      icon: "📸",
      href: "https://instagram.com/jamunsoap.in",
      subtext: "@jamunsoap.in",
    },
    {
      label: "WhatsApp",
      icon: "💬",
      href: "https://wa.me/918849764720",
      subtext: "Chat with us",
    },
  ];

  return (
    <div className="text-center">
      <span className="text-xs font-semibold uppercase tracking-widest text-[var(--muted-slate-purple)]">
        FOLLOW US
      </span>
      <h2 className="text-h2 text-[var(--jamun-royal)] mt-1 mb-2 font-serif font-semibold leading-[1.1]">
        Visit Our Social Pages
      </h2>
      <p className="text-body text-[var(--muted-slate-purple)] mb-6">
        Follow Jamun Soap for skincare tips, ingredient stories, and exclusive offers.
      </p>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
        {socials.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-[20px] bg-[var(--soft-lilac-mist)] border border-[var(--jamun-lilac)]/40 hover:bg-[var(--jamun-lilac)]/30 hover:-translate-y-0.5 transition-all duration-200 group"
          >
            <span className="text-xl">{social.icon}</span>
            <div className="text-left">
              <p className="text-body font-semibold text-[var(--jamun-royal)] leading-none">
                {social.label}
              </p>
              <p className="text-[11px] text-[var(--muted-slate-purple)] mt-0.5">
                {social.subtext}
              </p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SocialConnect;
