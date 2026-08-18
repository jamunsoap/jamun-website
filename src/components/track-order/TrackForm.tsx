"use client";

import React, { useState } from "react";

interface TrackFormProps {
  onSubmit: (orderId: string, phone: string) => void;
  isLoading: boolean;
  error: string | null;
}

export default function TrackForm({ onSubmit, isLoading, error }: TrackFormProps) {
  const [orderId, setOrderId] = useState("");
  const [phone, setPhone] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

  const validate = (): boolean => {
    const cleanOrderId = orderId.trim();
    const cleanPhone = phone.replace(/\D/g, "");

    // At least one must be provided
    if (!cleanOrderId && cleanPhone.length === 0) {
      setFormError("Please enter your Order ID or registered mobile number.");
      return false;
    }

    // If phone is provided, it must be 10 digits
    if (phone.trim() && cleanPhone.length !== 10) {
      setFormError("Please enter a valid 10-digit phone number.");
      return false;
    }

    setFormError(null);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      // Use Order ID if provided, otherwise phone number
      const query = orderId.trim() || phone.replace(/\D/g, "");
      onSubmit(query, phone);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full flex flex-col gap-4">

      {/* Hint text */}
      <p className="text-[11px] text-[var(--muted-slate-purple)] font-medium text-center leading-relaxed">
        Enter your <span className="font-bold text-[var(--jamun-royal)]">Order ID</span> or your registered{" "}
        <span className="font-bold text-[var(--jamun-royal)]">Mobile Number</span> to track your order.
      </p>

      {/* Error Banner */}
      {(error || formError) && (
        <div className="bg-red-50 text-red-700 text-xs px-4 py-3 border border-red-100 rounded-xl leading-relaxed text-center">
          ⚠️ {error || formError}
        </div>
      )}

      {/* Order ID (Optional) */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)] flex items-center gap-1">
          Order ID
          <span className="text-[10px] font-normal text-[var(--muted-slate-purple)]">(optional if using phone)</span>
        </label>
        <input
          type="text"
          placeholder="e.g. JAMUN-2026001"
          value={orderId}
          onChange={(e) => {
            setOrderId(e.target.value);
            setFormError(null);
          }}
          className="w-full bg-[var(--soft-lilac-mist)]/50 border border-[var(--jamun-lilac)]/50 rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-[var(--jamun-royal)] transition-all"
        />
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 border-t border-[var(--jamun-lilac)]/30" />
        <span className="text-[11px] font-semibold text-[var(--muted-slate-purple)] uppercase tracking-widest">or</span>
        <div className="flex-1 border-t border-[var(--jamun-lilac)]/30" />
      </div>

      {/* Mobile Number (Optional) */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)] flex items-center gap-1">
          Mobile Number
          <span className="text-[10px] font-normal text-[var(--muted-slate-purple)]">(optional if using Order ID)</span>
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[var(--muted-slate-purple)]">
            +91
          </span>
          <input
            type="tel"
            maxLength={10}
            placeholder="98765 43210"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              setFormError(null);
            }}
            className="w-full bg-[var(--soft-lilac-mist)]/50 border border-[var(--jamun-lilac)]/50 rounded-xl pl-14 pr-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white focus:border-[var(--jamun-royal)] transition-all"
          />
        </div>
      </div>

      {/* Submit button */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all duration-300 border-none mt-2 cursor-pointer disabled:opacity-50 flex items-center justify-center"
      >
        {isLoading ? "LOOKING UP SHIPMENT..." : "TRACK ORDER"}
      </button>
    </form>
  );
}
