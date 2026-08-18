"use client";
import React, { useState } from 'react';
import Link from 'next/link';

export default function CustomerQA() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    { q: 'Is it suitable for sensitive skin?', a: 'Yes, Jadui Jamun is crafted with natural ingredients and goat milk which are gentle on all skin types.' },
    { q: 'How long does one soap last?', a: 'Depending on usage, one bar typically lasts for 3-4 weeks for a single person.' },
    { q: 'Is COD available?', a: 'Yes, Cash on Delivery is available across all major pincodes in India.' },
    { q: 'Do you ship across India?', a: 'Yes, we deliver pan-India with estimated delivery times between 3-7 business days.' },
    { q: 'How can I track my order?', a: 'You will receive a tracking link via SMS and email once your order is dispatched.' },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-h2 text-center text-[var(--jamun-royal)] mb-8">Customer Q&A</h2>
      <div className="flex flex-col gap-4">
        {faqs.map((faq, idx) => (
          <div 
            key={idx} 
            className="border-b border-[var(--jamun-lilac)]/50 pb-4"
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex items-center justify-between text-left group"
            >
              <span className="font-medium text-lg text-[var(--jamun-midnight)] group-hover:text-[var(--jamun-royal)] transition-colors">
                {faq.q}
              </span>
              <span className="text-[var(--jamun-royal)] text-2xl font-light ml-4">
                {openIndex === idx ? '−' : '+'}
              </span>
            </button>
            <div 
              className={`overflow-hidden transition-all duration-300 ${
                openIndex === idx ? 'max-h-40 mt-3 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <p className="text-[var(--muted-slate-purple)] text-base pr-8">
                {faq.a}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="text-center mt-8 pt-4 border-t border-[var(--jamun-lilac)]/30">
        <p className="text-xs text-[var(--muted-slate-purple)] mb-2 font-medium">Have another question?</p>
        <Link
          href="/contact"
          className="inline-flex items-center gap-2 text-xs font-bold text-[#391959] bg-[#F3EBF5] hover:bg-[#D0B1D4]/40 px-4 py-2 rounded-full transition-colors border border-[#D0B1D4]/40"
        >
          💬 Contact Our Support Team
        </Link>
      </div>
    </div>
  );
}
