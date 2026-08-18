"use client";

import React, { useState } from "react";

interface ContactData {
  fullName: string;
  phone: string;
  email: string;
}

interface ContactFormProps {
  initialData: ContactData;
  onSubmit: (data: ContactData) => void;
}

export default function ContactForm({ initialData, onSubmit }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactData>(initialData);
  const [errors, setErrors] = useState<Partial<ContactData>>({});

  const validate = (): boolean => {
    const newErrors: Partial<ContactData> = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (cleanPhone.length !== 10) {
      newErrors.phone = "Please enter a valid 10-digit mobile number";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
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
    // Clear error when typing
    if (errors[name as keyof ContactData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <h3 className="font-serif font-bold text-base text-[var(--jamun-royal)] mb-1">
        Contact Information
      </h3>



      {/* Full Name */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
          Full Name
        </label>
        <input
          type="text"
          name="fullName"
          placeholder="Rahul Sharma"
          value={formData.fullName}
          onChange={handleChange}
          className={`w-full bg-[var(--soft-lilac-mist)]/50 border rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
            errors.fullName
              ? "border-red-400 focus:border-red-500"
              : "border-[var(--jamun-lilac)]/50 focus:border-[var(--jamun-royal)]"
          }`}
        />
        {errors.fullName && (
          <span className="text-[11px] text-red-500 font-medium pl-1">
            {errors.fullName}
          </span>
        )}
      </div>

      {/* Mobile Number */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
          Mobile Number
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[var(--muted-slate-purple)]">
            +91
          </span>
          <input
            type="tel"
            name="phone"
            maxLength={10}
            placeholder="98765 43210"
            value={formData.phone}
            onChange={handleChange}
            className={`w-full bg-[var(--soft-lilac-mist)]/50 border rounded-xl pl-14 pr-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
              errors.phone
                ? "border-red-400 focus:border-red-500"
                : "border-[var(--jamun-lilac)]/50 focus:border-[var(--jamun-royal)]"
            }`}
          />
        </div>
        {errors.phone && (
          <span className="text-[11px] text-red-500 font-medium pl-1">
            {errors.phone}
          </span>
        )}
      </div>

      {/* Email */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-semibold text-[var(--jamun-midnight)]">
          Email Address
        </label>
        <input
          type="email"
          name="email"
          placeholder="rahul@example.com"
          value={formData.email}
          onChange={handleChange}
          className={`w-full bg-[var(--soft-lilac-mist)]/50 border rounded-xl px-4 py-3 text-sm placeholder:text-gray-400 focus:outline-none focus:bg-white transition-all ${
            errors.email
              ? "border-red-400 focus:border-red-500"
              : "border-[var(--jamun-lilac)]/50 focus:border-[var(--jamun-royal)]"
          }`}
        />
        {errors.email && (
          <span className="text-[11px] text-red-500 font-medium pl-1">
            {errors.email}
          </span>
        )}
      </div>

      {/* CTA Button */}
      <button
        type="submit"
        className="w-full h-[52px] bg-gradient-to-r from-[#391959] to-[#67308C] hover:bg-[#562574] text-white font-bold text-sm tracking-wide rounded-[20px] shadow-sm hover:shadow-[0_8px_20px_rgba(103,48,140,0.25)] transition-all duration-300 border-none mt-4 cursor-pointer"
      >
        CONTINUE TO SHIPPING
      </button>
    </form>
  );
}
