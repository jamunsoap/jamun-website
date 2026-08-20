import React from "react";

export const HeroBenefits: React.FC = () => {
  const benefits = [
    "Dermatologically Approved",
    "Cold-Pressed Jamun Actives",
    "Zero Harsh Sulphates",
  ];

  return (
    <div className="flex flex-col gap-y-3.5 my-6  text-left w-fit">
      {benefits.map((benefit, index) => (
        <div
          key={index}
          className="flex items-center gap-2.5 text-xs uppercase tracking-[0.14em] font-semibold text-[var(--muted-slate-purple)] font-sans"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--jamun-berry)] shrink-0" />
          <span>{benefit}</span>
        </div>
      ))}
    </div>
  );
};

export default HeroBenefits;
