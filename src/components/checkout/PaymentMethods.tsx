"use client";

import React from "react";
import { PaymentMethod } from "@/types/order";

interface PaymentMethodsProps {
  selectedMethod: PaymentMethod;
  onChange: (method: PaymentMethod) => void;
}

export default function PaymentMethods({ selectedMethod, onChange }: PaymentMethodsProps) {
  const methods: { id: PaymentMethod; title: string; desc: string; icon: string }[] = [
    {
      id: "UPI",
      title: "UPI / Instant Pay",
      desc: "Pay instantly using UPI (Google Pay, PhonePe, Paytm)",
      icon: "⚡",
    },
    {
      id: "CARD",
      title: "Credit / Debit Card",
      desc: "Secure credit, debit, or ATM card payment",
      icon: "💳",
    },
    {
      id: "COD",
      title: "Cash On Delivery (COD)",
      desc: "Pay in cash or digital transaction after delivery",
      icon: "💵",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <h3 className="font-serif font-bold text-base text-[var(--jamun-royal)] mb-1">
        Payment Method
      </h3>

      <div className="flex flex-col gap-3">
        {methods.map((method) => {
          const isSelected = selectedMethod === method.id;
          return (
            <button
              key={method.id}
              type="button"
              onClick={() => onChange(method.id)}
              className={`w-full flex items-start text-left gap-4 p-4 border rounded-xl transition-all duration-300 ${
                isSelected
                  ? "bg-[var(--soft-lilac-mist)]/30 border-[var(--jamun-royal)] shadow-xs"
                  : "bg-white border-[var(--jamun-lilac)]/40 hover:border-[var(--jamun-royal)]/50"
              }`}
            >
              {/* Radio Indicator */}
              <div className="pt-0.5 shrink-0">
                <div
                  className={`w-[18px] h-[18px] rounded-full border flex items-center justify-center transition-colors ${
                    isSelected ? "border-[var(--jamun-royal)]" : "border-gray-300"
                  }`}
                >
                  {isSelected && (
                    <div className="w-[10px] h-[10px] rounded-full bg-[var(--jamun-royal)]" />
                  )}
                </div>
              </div>

              {/* Title & Desc */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="text-base leading-none shrink-0">{method.icon}</span>
                  <span className="font-bold text-sm text-[var(--jamun-midnight)]">
                    {method.title}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--muted-slate-purple)] mt-1 font-medium leading-normal">
                  {method.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
