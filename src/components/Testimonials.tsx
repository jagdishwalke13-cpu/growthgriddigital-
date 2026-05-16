import React from 'react';

const testimonials = [
  {
    quote: "GrowthGrid engineered a seamless user experience that guides our students through complex assessments with incredible clarity. The platform is flawless.",
    author: "Dr. Rashmi Shukla",
    tag: "Director, DMIT Know Your Talent"
  },
  {
    quote: "They built a complete digital ecosystem for us. The automated registration and payment backend handled massive traffic without a single glitch.",
    author: "Event Director",
    tag: "The Art Carnival"
  },
  {
    quote: "Our checkout speeds and conversion rates skyrocketed after the revamp. It feels less like a store and more like a premium software experience.",
    author: "Head of E-Commerce",
    tag: "LuxuryDrop"
  },
  {
    quote: "A visually stunning digital showroom that perfectly captures our high-end aesthetic. The 3D scroll experiences elevated our brand perception instantly.",
    author: "Brand Manager",
    tag: "NK Decor"
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section className="relative w-full py-24 overflow-hidden bg-[#050505]/70 backdrop-blur-sm z-20">
      <div className="text-center px-6 w-full max-w-4xl mx-auto flex flex-col items-center mb-16 relative z-10">
        <span className="text-[#00D9FF] text-sm font-bold uppercase tracking-widest mb-4 block">Client Success</span>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight font-display">
          Don't just take our word for it.
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto px-6 relative z-10">
        {testimonials.map((test, idx) => (
          <div key={idx} className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] p-8 md:p-10 relative group transition-all duration-300 hover:border-[#00D9FF]/50 hover:-translate-y-2 flex flex-col">
            <div className="text-yellow-400 text-sm tracking-widest mb-4 flex gap-1">
              ★★★★★
            </div>
            <p className="text-[#A0A8B8] text-lg leading-relaxed mb-8 flex-1 font-light italic">
              "{test.quote}"
            </p>
            <div>
              <h4 className="text-white font-bold font-display">{test.author}</h4>
              <p className="text-[#00D9FF] text-xs uppercase tracking-widest mt-1 font-bold">{test.tag}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
