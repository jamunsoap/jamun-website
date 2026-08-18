"use client";

import React from "react";
import Link from "next/link";

interface CheckoutFooterProps {
  onClose: () => void;
}

export default function CheckoutFooter({ onClose }: CheckoutFooterProps) {
  return (
    <div className="w-full text-center px-4 py-2 mt-2 select-none">
      <p className="text-[10px] text-[var(--muted-slate-purple)] leading-relaxed">
        By continuing, you agree to our{" "}
        <Link 
          href="/terms" 
          onClick={onClose}
          className="underline hover:text-[var(--jamun-royal)] font-semibold"
        >
          Terms of Service
        </Link>{" "}
        &amp;{" "}
        <Link 
          href="/privacy-policy" 
          onClick={onClose}
          className="underline hover:text-[var(--jamun-royal)] font-semibold"
        >
          Privacy Policy
        </Link>
      </p>
    </div>
  );
}
