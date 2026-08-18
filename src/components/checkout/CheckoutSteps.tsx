"use client";

import React from "react";

interface CheckoutStepsProps {
  currentStep: 1 | 2 | 3;
}

export default function CheckoutSteps({ currentStep }: CheckoutStepsProps) {
  const steps = [
    { number: 1, label: "Contact" },
    { number: 2, label: "Address" },
    { number: 3, label: "Payment" },
  ];

  return (
    <div className="w-full flex items-center justify-center py-4 select-none">
      <div className="flex items-center gap-2 sm:gap-4 max-w-md w-full justify-between px-4">
        {steps.map((step, idx) => (
          <React.Fragment key={step.number}>
            {/* Step Indicator Item */}
            <div className="flex items-center gap-2">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold border transition-all duration-300 ${
                  currentStep >= step.number
                    ? "bg-[var(--jamun-royal)] border-[var(--jamun-royal)] text-white"
                    : "border-[var(--jamun-lilac)]/60 text-[var(--muted-slate-purple)] bg-white"
                }`}
              >
                {step.number}
              </div>
              <span
                className={`text-xs font-semibold tracking-wide transition-colors duration-300 ${
                  currentStep === step.number
                    ? "text-[var(--jamun-royal)]"
                    : "text-[var(--muted-slate-purple)]"
                }`}
              >
                {step.label}
              </span>
            </div>

            {/* Line connector */}
            {idx < steps.length - 1 && (
              <div
                className={`flex-1 h-[2px] transition-all duration-500 rounded-full mx-2 ${
                  currentStep > step.number
                    ? "bg-[var(--jamun-royal)]"
                    : "bg-[var(--jamun-lilac)]/30"
                }`}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
