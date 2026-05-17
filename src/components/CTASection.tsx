import React from 'react';

export const CTASection: React.FC = () => {
  return (
    <section className="relative w-full py-32 flex flex-col items-center justify-center text-center px-6 border-t border-white/10 z-20 overflow-hidden bg-[#050505]/70 backdrop-blur-sm">
      <div className="absolute inset-0 m-auto w-[80vw] h-[80vw] md:w-[40vw] md:h-[40vw] bg-[#00D9FF] opacity-[0.07] blur-[100px] rounded-full pointer-events-none -z-10"></div>
      
      <h2 className="text-5xl md:text-8xl font-bold text-white tracking-tighter mb-6 relative z-10 font-display">
        Ready to scale?
      </h2>
      <p className="text-[#A0A8B8] text-lg md:text-xl max-w-2xl mb-10 relative z-10">
        Stop losing clients to slower, outdated websites. Let's engineer a digital presence that dominates your industry.
      </p>
      
      <a href="tel:+919371498275" className="px-10 py-5 rounded-full bg-[#00D9FF] text-black font-bold text-lg hover:bg-white hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] transition-all duration-300 transform hover:scale-105 inline-block relative z-10">
        Book Your Free Strategy Call
      </a>
    </section>
  );
};
