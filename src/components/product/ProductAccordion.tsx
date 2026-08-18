"use client";
import React, { useState } from 'react';

export default function ProductAccordion() {
  const [openSection, setOpenSection] = useState<string | null>('shipping');

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const accordionData = [
    {
      id: 'ingredients',
      title: 'Ingredients List',
      content: 'Jamun extract, Sandalwood Oil, Goat Milk, Fine Rice Particles, Glycerin, Purified Water.'
    },
    {
      id: 'benefits',
      title: 'Benefits',
      content: 'Deeply cleanses pores, naturally reduces tan, keeps skin moisturized without stripping natural oils, and leaves a lasting refreshing fragrance.'
    },
    {
      id: 'how-to-use',
      title: 'How To Use',
      content: 'Use twice daily. Lather between hands and apply to wet skin. Massage gently and rinse off.'
    },
    {
      id: 'storage',
      title: 'Storage Instructions',
      content: 'Store in a cool, dry place away from direct sunlight. Use a well-draining soap dish.'
    },
    {
      id: 'shipping',
      title: 'Shipping Information',
      content: 'Processing Time: Dispatched within 1-2 business days. Delivery: Estimated PAN India delivery within 3-7 business days. Free shipping eligibility shown at checkout.'
    },
    {
      id: 'returns',
      title: 'Return Policy',
      content: 'Return Policy: Returns are only accepted if the product is received damaged or mismatched. Otherwise, due to hygiene standards, we do not accept returns. Please contact us within 48 hours of delivery with photos for support.'
    }
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h2 className="text-h2 text-center text-[var(--jamun-royal)] mb-8">Product Details</h2>
      <div className="flex flex-col gap-3">
        {accordionData.map((item) => (
          <div 
            key={item.id} 
            className="border border-[var(--jamun-lilac)] rounded-[16px] overflow-hidden bg-white transition-all duration-300"
          >
            <button
              onClick={() => toggleSection(item.id)}
              className="w-full flex items-center justify-between p-5 text-left bg-white hover:bg-[var(--soft-lilac-mist)]/30 transition-colors"
            >
              <span className="font-semibold text-[var(--jamun-midnight)]">{item.title}</span>
              <span className="text-[var(--jamun-royal)] text-xl font-medium transition-transform duration-300">
                {openSection === item.id ? '−' : '+'}
              </span>
            </button>
            <div 
              className={`overflow-hidden transition-all duration-300 ${
                openSection === item.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
              }`}
            >
              <div className="p-5 pt-0 text-[var(--muted-slate-purple)] text-sm leading-relaxed">
                {item.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
