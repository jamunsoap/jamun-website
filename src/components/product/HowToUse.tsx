import React from 'react';

export default function HowToUse() {
  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-8 text-center">
      <h2 className="text-display text-[var(--jamun-royal)]">How To Use</h2>
      
      <div className="flex flex-col md:flex-row gap-6 justify-between relative mt-4">
        {/* Decorative Line (Desktop) */}
        <div className="hidden md:block absolute top-[40px] left-[10%] right-[10%] h-[2px] bg-[var(--jamun-lilac)]/30 -z-10" />
        
        {[
          { step: '01', title: 'Wet Soap', desc: 'Wet the Jadui Jamun Soap bar and your skin with water.' },
          { step: '02', title: 'Apply Gently', desc: 'Lather up the soap in your hands and massage gently on your face or body in circular motions.' },
          { step: '03', title: 'Rinse & Refresh', desc: 'Rinse thoroughly with clean water and pat dry for a fresh feeling.' },
          { step: '04', title: 'Enjoy Freshness', desc: 'Enjoy naturally fresh, healthy-looking, and glowing skin all day long.' }
        ].map((item, i) => (
          <div key={i} className="flex flex-col items-center flex-1 gap-4">
            <div className="w-20 h-20 rounded-full bg-white border-2 border-[var(--jamun-lilac)] flex items-center justify-center text-2xl font-serif text-[var(--jamun-royal)] font-bold shadow-jamun-card relative z-10">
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
