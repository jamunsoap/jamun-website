"use client";

import React, { useState, useEffect } from "react";
import { lookupPincode } from "@/lib/pincode";

interface AddressData {
  streetAddress: string;
  pincode: string;
  city: string;
  state: string;
  landmark?: string;
}

interface AddressFormProps {
  initialData: AddressData;
  onSubmit: (data: AddressData) => void;
}

export default function AddressForm({ initialData, onSubmit }: AddressFormProps) {
  const [formData, setFormData] = useState<AddressData>(initialData);
  const [errors, setErrors] = useState<Partial<AddressData>>({});
  const [loadingPincode, setLoadingPincode] = useState(false);

  // Trigger pincode lookup when it reaches exactly 6 digits
  useEffect(() => {
    const pincodeClean = formData.pincode.replace(/\D/g, "");
    if (pincodeClean.length === 6) {
      fetchPincodeData(pincodeClean);
    }
  }, [formData.pincode]);

  const fetchPincodeData = async (pin: string) => {
    setLoadingPincode(true);
    try {
      const res = await lookupPincode(pin);
      if (res.success) {
        setFormData((prev) => ({
          ...prev,
          city: res.city || prev.city,
          state: res.state || prev.state,
        }));
        
        setErrors((prev) => ({
          ...prev,
          city: undefined,
          state: undefined,
          pincode: undefined,
        }));
      } else {
        setErrors((prev) => ({
          ...prev,
          pincode: "Invalid pincode or not found. You can still fill details manually.",
        }));
      }
    } catch (err) {
      console.error("Failed to fetch pincode details", err);
    } finally {
      setLoadingPincode(false);
    }
  };

  const validate = (): boolean => {
    const newErrors: Partial<AddressData> = {};
    
    if (!formData.streetAddress.trim()) {
      newErrors.streetAddress = "Full street address is required";
    }

    const cleanPin = formData.pincode.replace(/\D/g, "");
    if (cleanPin.length !== 6) {
      newErrors.pincode = "Please enter a valid 6-digit Pincode";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear errors when typing
    if (errors[name as keyof AddressData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h3 className="font-serif font-bold text-base text-[var(--jamun-royal)] mb-1">
        Delivery Address
      </h3>

      {/* Street Address */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
          Full Address
        </label>
        <input
          type="text"
          name="streetAddress"
          placeholder="House no, Street, Area"
          value={formData.streetAddress}
          onChange={handleChange}
          className={`w-full bg-[var(--soft-lilac-mist)]/50 border rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
            errors.streetAddress
              ? "border-red-400 focus:border-red-500"
              : "border-[var(--jamun-lilac)]/50 focus:border-[var(--jamun-royal)]"
          }`}
        />
        {errors.streetAddress && (
          <span className="text-[11px] text-red-500 font-medium pl-1">
            {errors.streetAddress}
          </span>
        )}
      </div>

      {/* Landmark */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
          Landmark <span className="text-[var(--muted-slate-purple)] font-normal">(optional)</span>
        </label>
        <input
          type="text"
          name="landmark"
          placeholder="e.g. Near Heritage Park"
          value={formData.landmark || ""}
          onChange={handleChange}
          className="w-full bg-[var(--soft-lilac-mist)]/50 border border-[var(--jamun-lilac)]/50 rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:border-[var(--jamun-royal)] focus:bg-white transition-all"
        />
      </div>

      {/* Pincode */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
          Pincode
        </label>
        <div className="relative">
          <input
            type="text"
            name="pincode"
            maxLength={6}
            placeholder="560001"
            value={formData.pincode}
            onChange={handleChange}
            className={`w-full bg-[var(--soft-lilac-mist)]/50 border rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
              errors.pincode
                ? "border-red-400 focus:border-red-500"
                : "border-[var(--jamun-lilac)]/50 focus:border-[var(--jamun-royal)]"
            }`}
          />
          {loadingPincode && (
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-[var(--jamun-berry)] animate-pulse font-medium">
              Fetching...
            </span>
          )}
        </div>
        {errors.pincode && (
          <span className="text-[11px] text-red-500 font-medium pl-1">
            {errors.pincode}
          </span>
        )}
      </div>

      {/* City & State Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* City */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
            City
          </label>
          <input
            type="text"
            name="city"
            placeholder="Bengaluru"
            value={formData.city}
            onChange={handleChange}
            className={`w-full bg-[var(--soft-lilac-mist)]/50 border rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
              errors.city
                ? "border-red-400 focus:border-red-500"
                : "border-[var(--jamun-lilac)]/50 focus:border-[var(--jamun-royal)]"
            }`}
          />
          {errors.city && (
            <span className="text-[11px] text-red-500 font-medium pl-1">
              {errors.city}
            </span>
          )}
        </div>

        {/* State */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
            State
          </label>
          <input
            type="text"
            name="state"
            placeholder="Karnataka"
            value={formData.state}
            onChange={handleChange}
            className={`w-full bg-[var(--soft-lilac-mist)]/50 border rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
              errors.state
                ? "border-red-400 focus:border-red-500"
                : "border-[var(--jamun-lilac)]/50 focus:border-[var(--jamun-royal)]"
            }`}
          />
          {errors.state && (
            <span className="text-[11px] text-red-500 font-medium pl-1">
              {errors.state}
            </span>
          )}
        </div>
      </div>

      {/* CTA Button */}
      <button
        type="submit"
        className="w-full h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] hover:bg-[#562574] text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all duration-300 border-none mt-4 cursor-pointer"
      >
        CONTINUE TO PAYMENT
      </button>
    </form>
  );
}
