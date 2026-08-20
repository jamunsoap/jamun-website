"use client";
import React, { useState } from 'react';
import { SectionHeader } from '@/components/layout';

export default function ProductAccordion() {
  const [openSection, setOpenSection] = useState<string | null>('shipping');

  const toggleSection = (id: string) => {
    setOpenSection(openSection === id ? null : id);
  };

  const accordionData = [
    {
      id: 'ingredients',
      title: 'Ingredients List',
      content: 'Cold-pressed Jamun (Black Plum) extract, Mysore Sandalwood Oil, Pure Goat Milk, Fine Rice Powder (for gentle exfoliation), Glycerin, and Coconut Oil base.'
    },
    {
      id: 'benefits',
      title: 'Benefits',
      content: 'Deeply cleanses pores, naturally reduces tan and pigmentation, keeps skin moisturized without stripping natural oils, and leaves a lasting refreshing fragrance.'
    },
    {
      id: 'how-to-use',
      title: 'How To Use',
      content: 'Wet your face and body. Lather the Jadui Jamun Soap between your hands and gently massage onto skin in circular motions. Rinse thoroughly with water and pat dry.'
    },
    {
      id: 'storage',
      title: 'Storage Instructions',
      content: 'Store the soap in a cool, dry place away from direct sunlight. Always use a well-draining soap dish to prevent the soap from melting away and to extend its lifespan.'
    },
    {
      id: 'shipping',
      title: 'Shipping Information',
      content: 'Orders are processed within 24 hours. Standard delivery takes 3-5 business days across India. Free shipping is available for all prepaid orders above ₹499.'
    },
    {
      id: 'returns',
      title: 'Return Policy',
      content: 'Returns are only accepted if the product is received damaged or mismatched. Otherwise, due to hygiene standards, we do not accept returns. Please contact us within 48 hours of delivery with photos for support.'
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
              className="border border-[var(--jamun-lilac)] rounded-[16px] overflow-hidden bg-white transition-all duration-300"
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

        {/* Column 2 */}
        <div className="flex flex-col gap-4">
          {col2.map((item) => (
            <div 
              key={item.id} 
              className="border border-[var(--jamun-lilac)] rounded-[16px] overflow-hidden bg-white transition-all duration-300"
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
    </div>
  );
}
