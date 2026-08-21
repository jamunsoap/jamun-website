import React from 'react';
import { SectionHeader } from '@/components/layout';

export default function HowToUse() {
  return (
    <div className="max-w-6xl mx-auto flex flex-col gap-3 text-left px-4 w-full">
      <SectionHeader
        tag="APPLICATION RITUAL"
        title="How To Use"
        align="left"
        reveal={false}
        className="!mb-6 sm:!mb-8"
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 justify-between relative">
        
        {[
          { step: '01', title: 'Wet Soap', desc: 'Wet the Jadui Jamun Soap bar and your skin with water.' },
          { step: '02', title: 'Apply Gently', desc: 'Lather up the soap in your hands and massage gently on your face or body in circular motions.' },
          { step: '03', title: 'Rinse & Refresh', desc: 'Rinse thoroughly with clean water and pat dry for a fresh feeling.' },
          { step: '04', title: 'Enjoy Freshness', desc: 'Enjoy naturally fresh, healthy-looking, and glowing skin all day long.' }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-start text-left flex-1 gap-4">
            <div className="w-16 h-16 rounded-full bg-[var(--soft-lilac-mist)] border border-[var(--jamun-lilac)] flex items-center justify-center text-xl font-serif text-[var(--jamun-royal)] font-bold relative z-10">
              {item.step}
            </div>
            <div>
              <h3 className="font-bold text-[var(--jamun-midnight)] text-lg">{item.title}</h3>
              <p className="text-sm text-[var(--muted-slate-purple)] mt-1">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
