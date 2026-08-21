"use client";
import React, { useState } from 'react';
import { SectionHeader } from '@/components/layout';

export default function ProductAccordion() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const accordionData = [
    {
      id: 'ingredients',
      title: 'Ingredients List',
      content: [
        'Real Jamun (Black Plum) extract: Cleans oily skin and prevents pimples.',
        'Pure Mysore Sandalwood Oil: Gives a calming natural scent.',
        'Nourishing Goat Milk: Keeps your skin baby-soft.',
        'Fine Rice Powder: Gently scrubs away dead skin.',
        'Natural Coconut Oil & Glycerin: Creates a healthy, moisturizing soap base.',
        '100% safe: No harsh chemicals, no parabens, and no sulfates.'
      ]
    },
    {
      id: 'benefits',
      title: 'Skin Benefits',
      content: [
        'Deep cleans your pores to clear out dirt and excess oil.',
        'Helps naturally fade sun tan and uneven skin tone over time.',
        'Keeps your skin hydrated and smooth (never feels dry or tight after a shower).',
        'Leaves a relaxing, natural woody scent that stays with you all day.'
      ]
    },
    {
      id: 'how-to-use',
      title: 'How To Use',
      content: [
        'Wet your face or body with clean water.',
        'Rub the soap bar between your wet hands to build up a rich, creamy lather.',
        'Massage this lather gently onto your skin in smooth, circular motions.',
        'Rinse off thoroughly with fresh water and pat dry with a soft towel.'
      ]
    },
    {
      id: 'storage',
      title: 'Storage Instructions',
      content: [
        'Always place the soap bar on a dish that drains water fully.',
        'Store it away from direct shower spray when you are not using it.',
        'Keeping the soap dry between uses makes it last twice as long.'
      ]
    },
    {
      id: 'shipping',
      title: 'Shipping Information',
      content: [
        'Fast Dispatch: We pack and ship all orders within 24 hours.',
        'Delivery Time: Standard delivery takes 3 to 5 business days across India.',
        'Free Shipping: 100% FREE on all orders above ₹449.',
        'Easy Tracking: You will get a live tracking link via SMS/WhatsApp.'
      ]
    },
    {
      id: 'returns',
      title: 'Return Policy',
      content: [
        'Damaged or Wrong Items: Contact us within 48 hours with a photo for a free replacement.',
        'Hygiene Standard: Because it is a personal care product, we cannot accept returns on soaps that have already been opened.'
      ]
    }
  ];

  const col1 = accordionData.filter((_, idx) => idx % 2 === 0);
  const col2 = accordionData.filter((_, idx) => idx % 2 !== 0);

  return (
    <div className="max-w-4xl mx-auto px-4 w-full">
      <SectionHeader
        tag="THE ESSENTIALS"
        title="Product Details & FAQs"
        align="left"
        reveal={false}
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2 items-start">
        {/* Column 1 */}
        <div className="flex flex-col gap-4">
          {col1.map((item) => (
            <div 
              key={item.id} 
              className="border border-[var(--jamun-lilac)] rounded-[16px] overflow-hidden bg-white transition-all duration-300 shadow-3xs"
            >
              <button
                onClick={() => toggleSection(item.id)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-[var(--soft-lilac-mist)]/20 transition-colors cursor-pointer"
              >
                <span className="font-serif font-bold text-lg text-[var(--jamun-royal)] tracking-wide">{item.title}</span>
                <span className="text-[var(--jamun-royal)] text-xl font-medium transition-transform duration-300">
                  {openSection === item.id ? '−' : '+'}
                </span>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openSection === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-[var(--muted-slate-purple)] text-sm leading-relaxed font-sans font-medium">
                  <ul className="list-disc pl-4 space-y-1.5">
                    {item.content.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Column 2 */}
        <div className="flex flex-col gap-4">
          {col2.map((item) => (
            <div 
              key={item.id} 
              className="border border-[var(--jamun-lilac)] rounded-[16px] overflow-hidden bg-white transition-all duration-300 shadow-3xs"
            >
              <button
                onClick={() => toggleSection(item.id)}
                className="w-full flex items-center justify-between p-6 text-left bg-white hover:bg-[var(--soft-lilac-mist)]/20 transition-colors cursor-pointer"
              >
                <span className="font-serif font-bold text-lg text-[var(--jamun-royal)] tracking-wide">{item.title}</span>
                <span className="text-[var(--jamun-royal)] text-xl font-medium transition-transform duration-300">
                  {openSection === item.id ? '−' : '+'}
                </span>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-300 ${
                  openSection === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="p-6 pt-0 text-[var(--muted-slate-purple)] text-sm leading-relaxed font-sans font-medium">
                  <ul className="list-disc pl-4 space-y-1.5">
                    {item.content.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
