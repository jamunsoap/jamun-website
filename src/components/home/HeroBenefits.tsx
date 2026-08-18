import React from "react";

export const HeroBenefits: React.FC = () => {
  const benefits = [
    "Dermatologically Approved",
    "Cold-Pressed Jamun Actives",
    "Zero Harsh Sulphates",
  ];

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 my-6 select-none">
      {benefits.map((benefit, index) => (
        <div
          key={index}
          className="flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-medium text-[var(--muted-slate-purple)]"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--jamun-berry)]" />
          <span>{benefit}</span>
        </div>
      ))}
    </div>
  );
};

export default HeroBenefits;
