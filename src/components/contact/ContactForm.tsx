"use client";

import React, { useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FieldError = Partial<Record<keyof FormState, string>>;

// ─── Constants ────────────────────────────────────────────────────────────────

const HELP_BLOCKS = [
  {
    icon: (
      <svg className="w-5 h-5 text-[#391959]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" strokeLinecap="round" strokeLinejoin="round"/>
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" strokeLinecap="round" strokeLinejoin="round"/>
        <line x1="12" y1="22.08" x2="12" y2="12" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Order Support",
    desc: "Track deliveries, update addresses, and manage your orders.",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#39770A]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 2C12 2 13.5 7.5 17.5 9.5C21.5 11.5 22 15 20 18C18 21 14 22 12 22C10 22 6 21 4 18C2 15 2.5 11.5 6.5 9.5C10.5 7.5 12 2 12 2Z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Product Questions",
    desc: "Learn about ingredients, skin benefits, and how to use our products.",
  },
  {
    icon: (
      <svg className="w-5 h-5 text-[#6B205D]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Quick Assistance",
    desc: "Need something urgently? Our support team is ready to resolve it fast.",
  },
];

// ─── Inline Validation ────────────────────────────────────────────────────────

function validate(form: FormState): FieldError {
  const errors: FieldError = {};
  if (!form.name.trim()) {
    errors.name = "Full Name is required.";
  }
  if (!form.email.trim()) {
    errors.email = "Email Address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.phone.trim()) {
    errors.phone = "Mobile Number is required.";
  } else if (!/^[0-9+\s-]{10,15}$/.test(form.phone.trim())) {
    errors.phone = "Enter a valid 10-digit mobile number.";
  }
  if (!form.message.trim()) {
    errors.message = "Message cannot be empty.";
  } else if (form.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }
  return errors;
}

// ─── Sub-Components ───────────────────────────────────────────────────────────

const LABEL_CLASS = "block text-[13px] font-semibold text-[#1F0F2E] mb-1.5 tracking-wide";

const INPUT_BASE = "w-full bg-[#FAF7FC]/30 border rounded-[12px] py-3.5 px-4 text-[#1F0F2E] text-[14px] placeholder:text-[#5F5266]/40 outline-none transition-all duration-300";
const INPUT_NORMAL = `${INPUT_BASE} border-[#D0B1D4]/50 hover:border-[#D0B1D4] focus:border-[#391959] focus:bg-white focus:ring-4 focus:ring-[#391959]/5`;
const INPUT_ERROR = `${INPUT_BASE} border-red-400/70 focus:border-red-500 focus:ring-4 focus:ring-red-500/5 bg-red-50/10`;

function FieldErrorMsg({ error }: { error?: string }) {
  if (!error) return null;
  return (
    <p className="mt-1 text-[12px] text-red-500 flex items-center gap-1.5 animate-in fade-in slide-in-from-top-1 duration-200">
      <svg className="w-3.5 h-3.5 shrink-0" viewBox="0 0 12 12" fill="currentColor">
        <path d="M6 0a6 6 0 100 12A6 6 0 006 0zm-.5 4h1v4h-1V4zm0 5h1v1h-1V9z" />
      </svg>
      {error}
    </p>
  );
}

function Field({
  label,
  id,
  error,
  required,
  children,
}: {
  label: string;
  id: string;
  error?: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col">
      <label htmlFor={id} className={LABEL_CLASS}>
        {label}
        {required && <span className="text-[#67308C] ml-0.5">*</span>}
      </label>
      {children}
      <FieldErrorMsg error={error} />
    </div>
  );
}

// ─── Success State ────────────────────────────────────────────────────────────

function SuccessState({ onReset }: { onReset: () => void }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-12 px-6 animate-in zoom-in-95 duration-500">
      {/* Animated Glow Check Container */}
      <div className="w-20 h-20 rounded-full bg-[#E8F8F0] border-2 border-[#25D366]/30 flex items-center justify-center mb-6 shadow-xs animate-pulse">
        <svg
          className="w-10 h-10 text-[#075E54]"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={3}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
        </svg>
      </div>
      
      <h3 className="font-serif font-semibold text-[#391959] text-2xl mb-3">
        Message Sent Successfully!
      </h3>
      
      <p className="text-[14px] text-[#5F5266] leading-relaxed max-w-sm mb-8">
        Thank you for reaching out. A skincare specialist from our support team will review your message and connect with you on your mobile number within <span className="font-bold text-[#391959]">24 hours</span>.
      </p>

      <button
        onClick={onReset}
        type="button"
        className="text-[13px] font-bold text-[#391959] hover:text-[#67308C] border-b border-[#391959] hover:border-[#67308C] transition-all pb-0.5 cursor-pointer"
      >
        Send Another Message
      </button>
    </div>
  );
}

// ─── Help Sidebar ─────────────────────────────────────────────────────────────

function HelpSidebar() {
  return (
    <div className="flex flex-col h-full justify-start gap-6 text-left">
      {/* Sidebar Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-widest text-[#5F5266]">
          SUPPORT CENTRE
        </span>
        <h2 className="font-serif font-semibold text-[#391959] text-xl sm:text-2xl mt-1 leading-tight">
          How Can We Help?
        </h2>
        <p className="text-[13px] text-[#5F5266] leading-relaxed mt-2">
          Submit your question in the contact form, and we will direct it to our expert team for quick assistance.
        </p>
      </div>

      {/* Help Blocks */}
      <div className="flex flex-col gap-4">
        {HELP_BLOCKS.map((block) => (
          <div
            key={block.title}
            className="flex items-start gap-4 p-4 rounded-[16px] bg-[var(--card)] border border-[#D0B1D4]/30 hover:border-[#D0B1D4] hover:shadow-xs transition-all duration-300 group"
          >
            <div className="w-10 h-10 rounded-xl bg-[#FAF7FC] border border-[#D0B1D4]/20 flex items-center justify-center shrink-0">
              {block.icon}
            </div>
            <div>
              <p className="font-serif font-semibold text-[#391959] text-[14px] mb-0.5">
                {block.title}
              </p>
              <p className="text-[12px] text-[#5F5266] leading-relaxed">
                {block.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export const ContactForm: React.FC = () => {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FieldError>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error
    if (errors[name as keyof FormState]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const fieldErrors = validate(form);
    if (Object.keys(fieldErrors).length > 0) {
      setErrors(fieldErrors);
      return;
    }
    setLoading(true);
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: "aa007e9e-8ab5-4509-8aca-6371a61356c7",
          name: form.name,
          email: form.email,
          phone: form.phone,
          message: form.message,
          subject: `New Contact Message from ${form.name} - Jadui Jamun`,
          from_name: "Jadui Jamun Website",
        }),
      });
      const result = await response.json();
      if (result.success) {
        setSubmitted(true);
      } else {
        alert(result.message || "Something went wrong. Please try again.");
      }
    } catch (err) {
      console.error("Web3Forms submission error:", err);
      alert("Network error. Please try again or contact us on WhatsApp.");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setForm({ name: "", email: "", phone: "", message: "" });
    setErrors({});
    setSubmitted(false);
  };

  const getInputClass = (field: keyof FormState) =>
    errors[field] ? INPUT_ERROR : INPUT_NORMAL;

  return (
    <div className="w-full flex flex-col lg:flex-row gap-8 lg:gap-10 items-stretch max-w-6xl mx-auto">
      
      {/* ── LEFT: Form Card (Symmetrical Leaf Card shape) ────────────────── */}
      <div className="w-full lg:w-[62%] order-last lg:order-first">
        <div className="bg-[var(--card)] border border-[#D0B1D4]/45 rounded-[32px_12px_32px_12px] px-5 py-4 sm:px-7 sm:py-6 shadow-[0_12px_36px_rgba(57,25,89,0.04)] relative overflow-hidden h-full flex flex-col justify-start">
          
          {/* Subtle concentric circles watermark */}
          <div className="absolute inset-0 bg-radial-[circle_at_bottom_left] from-[#F3EBF5]/15 to-transparent pointer-events-none" />

          {/* Success or Form */}
          {submitted ? (
            <SuccessState onReset={handleReset} />
          ) : (
            <>
              {/* Form Heading */}
              <div className="mb-6 pb-5 border-b border-[#D0B1D4]/30">
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#5F5266]">
                  CONTACT FORM
                </span>
                <h2 className="font-serif font-semibold text-[#391959] text-2xl sm:text-3xl mt-1 leading-tight">
                  Send Us A Message
                </h2>
              </div>

              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6 relative z-10">
                {/* Name + Mobile Number (2-column grid on sm+) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Field
                    label="Full Name"
                    id="contact-name"
                    error={errors.name}
                    required
                  >
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      autoComplete="name"
                      placeholder="e.g. Rahul Sharma"
                      value={form.name}
                      onChange={handleChange}
                      className={getInputClass("name")}
                    />
                  </Field>

                  <Field
                    label="Mobile Number"
                    id="contact-phone"
                    error={errors.phone}
                    required
                  >
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      placeholder="e.g. 9876543210"
                      value={form.phone}
                      onChange={handleChange}
                      className={getInputClass("phone")}
                    />
                  </Field>
                </div>

                {/* Email Address */}
                <Field
                  label="Email Address"
                  id="contact-email"
                  error={errors.email}
                  required
                >
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    placeholder="e.g. rahul@example.com"
                    value={form.email}
                    onChange={handleChange}
                    className={getInputClass("email")}
                  />
                </Field>

                {/* Message — Full Width */}
                <Field
                  label="Message"
                  id="contact-message"
                  error={errors.message}
                  required
                >
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell us what you need help with..."
                    value={form.message}
                    onChange={handleChange}
                    className={`${getInputClass("message")} resize-none`}
                  />
                </Field>

                {/* Submit button bar */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 pt-2 border-t border-[#D0B1D4]/30 mt-2">
                  <p className="text-[12.5px] text-[#5F5266] leading-relaxed flex items-center gap-1.5">
                    <span>🔒</span>
                    We respect your privacy. Secure form.
                  </p>

                  <button
                    type="submit"
                    disabled={loading}
                    className="group/btn w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 h-[50px] px-9 bg-[#391959] hover:bg-[#562574] text-white text-[13px] font-semibold tracking-wide rounded-full transition-all duration-300 shadow-[0_4px_14px_rgba(57,25,89,0.2)] hover:shadow-[0_8px_24px_rgba(103,48,140,0.35)] disabled:opacity-60 disabled:cursor-not-allowed border-none cursor-pointer"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-4.5 w-4.5 text-white" viewBox="0 0 24 24" fill="none">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg
                          className="w-4 h-4 transition-transform duration-300 ease-out group-hover/btn:translate-x-1"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2.5}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </>
          )}
        </div>
      </div>

      {/* ── RIGHT: Help Sidebar ── */}
      <div className="w-full lg:w-[38%]">
        <div className="bg-[var(--card)] border border-[#D0B1D4]/45 rounded-[12px_32px_12px_32px] px-5 py-4 sm:px-7 sm:py-6 shadow-[0_12px_36px_rgba(57,25,89,0.04)] h-full flex flex-col justify-start">
          <HelpSidebar />
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
