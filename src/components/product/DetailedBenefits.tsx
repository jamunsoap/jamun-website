import React from 'react';

export default function DetailedBenefits() {
  return (
    <div className="flex flex-col gap-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: '✨', title: 'Deep Cleansing', desc: "Removes impurities, clears clogged pores, and flushes breakout-causing dirt without stripping your skin's protective oil barrier." },
          { icon: '💧', title: 'Refreshing Fragrance', desc: 'Enriched with pure Sandalwood oil for a refreshing, natural, and woody aroma that keeps you fresh all day.' },
          { icon: '🌸', title: 'Bright Looking Skin', desc: "Gentle Rice particles remove dead cells while Jamun antioxidants repair dullness to restore skin's natural brightness." },
          { icon: '🌿', title: 'Tan Care', desc: 'Ellagic Acid and natural Vitamin C compounds assist in soothing UV-exposed cells and reducing pigmentation or uneven tan lines.' }
        ].map((benefit, i) => (
          <div key={i} className="card-jamun flex flex-col items-center text-center gap-4 group">
            <div className="w-16 h-16 rounded-full bg-[var(--soft-lilac-mist)] flex items-center justify-center text-3xl group-hover:scale-110 transition-transform duration-300">
              {benefit.icon}
            </div>
            <h3 className="text-h3 text-[var(--jamun-royal)]">{benefit.title}</h3>
            <p className="text-small text-[var(--muted-slate-purple)]">{benefit.desc}</p>
          </div>
        ))}
      </div>
      
      {/* Premium Checklist underneath */}
      <div className="flex flex-wrap justify-center gap-4 md:gap-8 mt-6">
        {[
          'Suitable for all skin types',
          'Dermatologically tested',
          'Deep cleansing',
          'Refreshing fragrance',
          'Chemical-free formulation'
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="text-[var(--jamun-berry)]">✓</span>
            <span className="font-medium text-[var(--jamun-midnight)]">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
