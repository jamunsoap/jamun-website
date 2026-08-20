import React from 'react';
import { OptimizedImage } from '@/components/ui/OptimizedImage';
import { IMAGE_ASSETS } from '@/lib/images';

export default function IngredientStory() {
  const ingredients = [
    { name: 'Jamun', desc: 'Rich in Ellagic acid & Vitamin C for oil balance and antioxidant healing.', image: IMAGE_ASSETS.ingredients.jamun },
    { name: 'Sandalwood', desc: 'Traditionally valued for its cooling, soothing, and anti-inflammatory fragrance.', image: IMAGE_ASSETS.ingredients.sandalwood },
    { name: 'Goat Milk', desc: 'Nourishes the skin barrier, keeping it moisturized and highly soft.', image: IMAGE_ASSETS.ingredients.goatMilk },
    { name: 'Rice', desc: 'Natural, ultra-fine polishing scrub for smooth-looking skin.', image: IMAGE_ASSETS.ingredients.rice }
  ];

  return (
    <div className="flex flex-col gap-10 items-center text-center max-w-5xl mx-auto">
      <h2 className="text-3xl sm:text-4xl lg:text-[42px] text-[var(--jamun-royal)] font-serif font-normal leading-[1.15] tracking-[-0.02em]">Nature Powered Formula</h2>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
        {ingredients.map((item, i) => (
          <div key={i} className="flex flex-col items-center gap-4 group">
            <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden flex items-center justify-center shadow-jamun-subtle group-hover:shadow-jamun-hover transition-all duration-300 border border-[var(--jamun-lilac)]/50 relative bg-white">
              <OptimizedImage
                src={item.image.src}
                alt={item.image.alt}
                fill
                preset="card"
                blurDataURL={item.image.blurDataURL}
                className="object-contain p-0 animate-fade-in"
              />
            </div>
            <div>
              <h3 className="text-xl font-sans text-[var(--jamun-midnight)] font-bold mb-1">{item.name}</h3>
              <p className="text-sm text-[var(--muted-slate-purple)]">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
