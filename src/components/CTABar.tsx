import React from 'react';

export const CTABar: React.FC = () => {
  return (
    <section id="cta-bar" className="relative w-full flex justify-center z-20 mt-8 mb-4 px-4 overflow-hidden">
      <div className="max-w-4xl w-full bg-gradient-to-r from-black via-[#0a1226] to-black border border-white/10 rounded-2xl p-8 flex flex-col sm:flex-row items-center justify-between shadow-[0_0_40px_rgba(30,144,255,0.15)] relative backdrop-blur-md">
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1E90FF]/50 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#1E90FF]/20 to-transparent"></div>
        
        <div className="text-center sm:text-left mb-6 sm:mb-0 relative z-10">
          <h3 className="text-2xl font-display font-medium text-white mb-2 tracking-wide text-shadow-cyan">Ready to Scale?</h3>
          <p className="text-[#A0A8B8] text-sm md:text-base selection:bg-[#1E90FF] selection:text-black">Let's build your digital empire today.</p>
        </div>
        <div className="flex items-center gap-4 relative z-10 w-full sm:w-auto">
          <a 
            href="tel:+919371498275" 
            className="w-full sm:w-auto px-8 py-4 rounded-xl border border-[#1E90FF] bg-[#1E90FF]/10 text-white font-bold text-[13px] tracking-widest shadow-[0_0_20px_rgba(30,144,255,0.3)] hover:bg-[#1E90FF]/25 hover:shadow-[0_0_30px_rgba(30,144,255,0.5)] transition-all uppercase text-center whitespace-nowrap"
          >
            Call Now: +91 93714 98275
          </a>
        </div>
      </div>
    </section>
  );
};
