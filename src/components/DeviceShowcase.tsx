import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const DeviceShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const laptopRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !laptopRef.current || !phoneRef.current) return;

    let ctx = gsap.context(() => {
      // Entry animation setup
      gsap.set(laptopRef.current, { x: 200, opacity: 0 });
      gsap.set(phoneRef.current, { x: 200, opacity: 0 });
      
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          toggleActions: "play none none none"
        }
      });
      tl.to(laptopRef.current, { x: 0, opacity: 1, duration: 1.5, ease: "power3.out" })
        .to(phoneRef.current, { x: 0, opacity: 1, duration: 1, ease: "back.out(1.5)" }, "-=1");

      // Setup initial hover states
      gsap.to(laptopRef.current, {
        y: "-=15",
        duration: 3,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut"
      });
      
      gsap.to(phoneRef.current, {
        y: "-=10",
        duration: 2.5,
        yoyo: true,
        repeat: -1,
        ease: "sine.inOut",
        delay: 0.5
      });
    }, containerRef);
    
    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="device-ecosystem w-full max-w-[900px] mx-auto relative flex justify-center items-center" style={{ perspective: '2500px', transformStyle: 'preserve-3d', height: '600px' }}>
      
      <div ref={laptopRef} className="laptop-3d relative" style={{ transform: 'rotateX(10deg) rotateY(-15deg) rotateZ(2deg)', transformStyle: 'preserve-3d' }}>
        <div className="laptop-screen w-[750px] h-[480px] bg-[#050814] border-2 border-[#1E90FF]/30 rounded-2xl overflow-hidden relative shadow-[0_0_50px_rgba(0,123,255,0.2)] flex flex-col items-center justify-center">
          {/* Add a subtle radial gradient background in the screen */}
          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, var(--neon-blue) 0%, transparent 60%)' }} />

          {/* Header */}
          <h3 className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#1E90FF] font-bold text-[32px] uppercase tracking-[0.2em] mb-12 text-center z-10" style={{ textShadow: '0 0 20px rgba(30, 144, 255, 0.5)' }}>
            Scaling Digital Ecosystems
          </h3>

          {/* CTAs */}
          <div className="flex gap-8 z-10">
            <button className="px-10 py-5 rounded-xl border border-[#1E90FF] shadow-[inset_0_0_20px_rgba(30,144,255,0.3),_0_0_30px_rgba(30,144,255,0.4)] backdrop-blur-[10px] bg-[#1E90FF]/10 text-white font-bold tracking-widest text-[14px] uppercase hover:bg-[#1E90FF]/20 transition-all cursor-pointer relative overflow-hidden">
              Launch Project
            </button>
            <button className="px-10 py-5 rounded-xl border border-white/20 shadow-[0_0_15px_rgba(255,255,255,0.05)] backdrop-blur-[10px] bg-white/5 text-white/90 font-bold tracking-widest text-[14px] uppercase hover:border-white/40 transition-all cursor-pointer">
              Watch Showreel
            </button>
          </div>
        </div>
        <div className="laptop-base w-[750px] h-[25px] bg-gradient-to-b from-[#333] to-[#111] rounded-b-3xl absolute bottom-[-25px] left-0 shadow-[-20px_20px_50px_rgba(0,0,0,0.9)]">
          <div className="indent w-[120px] h-[6px] bg-[#050505] mx-auto rounded-b-md"></div>
        </div>
      </div>

      <div ref={phoneRef} className="phone-3d absolute" style={{ width: '280px', height: '580px', bottom: '-10%', left: '-5%', transform: 'translateZ(120px) rotateY(-5deg)', transformStyle: 'preserve-3d' }}>
        <div className="phone-body w-full h-full bg-[#050814] border-[4px] border-[#222] rounded-[2.5rem] overflow-hidden shadow-[-15px_15px_40px_rgba(0,0,0,0.8)] relative flex flex-col p-6 pt-12">
          {/* Dynamic Island */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[35%] h-[9px] bg-black rounded-full z-20 shadow-[inset_0_0_2px_rgba(255,255,255,0.1)]" />

          <h4 className="text-white font-display font-medium leading-[1.1] text-3xl text-center mt-6 z-10">
            Launch Your<br />Digital Empire.
          </h4>
          
          <div className="flex flex-col gap-3 mt-8 z-10">
            <div className="px-5 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-[10px] text-[13px] font-bold text-white/90 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]">
              AI Automation
            </div>
            <div className="px-5 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-[10px] text-[13px] font-bold text-white/90 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]">
              SEO Optimization
            </div>
            <div className="px-5 py-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-[10px] text-[13px] font-bold text-white/90 shadow-[inset_0_0_10px_rgba(255,255,255,0.02)]">
              Branding
            </div>
          </div>

          <div className="absolute bottom-6 left-6 right-6 z-10">
            <a href="tel:+919371498275" className="w-full h-16 rounded-xl border border-[#1E90FF] bg-[#050505] flex items-center justify-center text-[12px] font-bold text-white tracking-widest shadow-[0_0_20px_rgba(30,144,255,0.4)] backdrop-blur-[10px] hover:bg-[#1E90FF]/20 transition-all uppercase animate-pulse decoration-none cursor-pointer">
              Call Now
            </a>
          </div>

          {/* Background Glow */}
          <div className="absolute bottom-[-10%] left-[-20%] right-[-20%] h-[50%] bg-[#1E90FF] opacity-10 blur-[40px] pointer-events-none" />
        </div>
      </div>

    </div>
  );
};


