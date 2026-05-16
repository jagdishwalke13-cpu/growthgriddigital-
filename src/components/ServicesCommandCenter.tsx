import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const ServicesCommandCenter: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(headerRef.current,
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1, 
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards staggered entrance
      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-24 bg-[#050505]/70 backdrop-blur-sm z-20 flex flex-col items-center">
      <div className="w-full px-6 max-w-7xl mx-auto flex flex-col">
        {/* Header */}
        <div ref={headerRef} className="text-center md:text-left z-10 w-full mb-16">
          <span className="block text-[#00D9FF] text-sm font-bold tracking-widest uppercase mb-4">Engineering scalable digital ecosystems to dominate your market.</span>
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight font-display">
            Services Command Center.
          </h2>
        </div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 relative z-10">
          
          {/* Card 1: Web Engineering & Architecture (Wide) */}
          <div 
            ref={el => cardsRef.current[0] = el}
            className="md:col-span-2 relative overflow-hidden rounded-[2rem] bg-[#0A0A0F]/60 backdrop-blur-3xl border border-white/10 p-8 md:p-10 flex flex-col group transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/50"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-500/30 transition-colors"></div>
            
            <div className="h-48 md:h-64 relative flex items-center justify-center mb-6 perspective-[1000px]">
              <div className="w-64 md:w-80 bg-white/5 border border-white/10 rounded-xl backdrop-blur-md rotate-[-2deg] shadow-[0_20px_50px_rgba(168,85,247,0.15)] p-4 md:p-6 flex flex-col gap-3 group-hover:rotate-0 group-hover:scale-105 transition-all duration-700 preserve-3d translate-z-10">
                <div className="flex gap-2 items-center border-b border-white/5 pb-3">
                  <div className="w-3 h-3 rounded-full bg-red-500/50" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/50" />
                  <div className="w-3 h-3 rounded-full bg-green-500/50" />
                </div>
                <div className="flex flex-col gap-2 font-mono text-[10px] md:text-xs">
                  <div><span className="text-cyan-400">const</span> <span className="text-blue-400">buildPlatform</span> = <span className="text-white/50">() =&gt; {'{'}</span></div>
                  <div className="pl-4 text-cyan-400">return next_js_ecosystem;</div>
                  <div className="text-white/50">{'}'}</div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 flex-1 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Web Engineering & Architecture</h3>
              <p className="text-[#A0A8B8] leading-relaxed mb-8 max-w-[85%] text-sm md:text-base">We don't use templates. We engineer high-performance, scalable digital storefronts using modern tech stacks. Built for speed, optimized for search, and designed to instantly establish brand authority.</p>
              <a href="/services" className="mt-auto self-start px-6 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white backdrop-blur-md group-hover:bg-purple-500/20 group-hover:border-purple-400 transition-all duration-300 inline-block text-center">Explore Service</a>
            </div>
          </div>

          {/* Card 2: Social Identity (Square) */}
          <div 
            ref={el => cardsRef.current[1] = el}
            className="md:col-span-1 relative overflow-hidden rounded-[2rem] bg-[#0A0A0F]/60 backdrop-blur-3xl border border-white/10 p-8 md:p-10 flex flex-col group transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/50"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-500/30 transition-colors"></div>
            
            <div className="h-48 md:h-64 relative flex items-center justify-center mb-6 perspective-[1000px]">
              <div className="relative w-full h-full flex items-center justify-center preserve-3d group-hover:rotate-y-12 transition-transform duration-700">
                <div className="absolute w-32 h-16 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-md -translate-x-4 -translate-y-6 shadow-[0_10px_30px_rgba(168,85,247,0.2)] flex items-center px-4 translate-z-[40px] group-hover:-translate-y-8 transition-transform duration-700">
                   <div className="w-6 h-6 rounded-full bg-purple-500/40 mr-3" />
                   <div className="flex-1 space-y-2">
                     <div className="w-full h-1.5 bg-white/20 rounded-full" />
                     <div className="w-1/2 h-1.5 bg-white/10 rounded-full" />
                   </div>
                </div>
                <div className="absolute w-36 h-20 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-md translate-x-4 translate-y-4 shadow-[0_10px_30px_rgba(236,72,153,0.2)] flex px-4 pt-4 translate-z-[80px] group-hover:translate-y-2 group-hover:translate-z-[100px] transition-transform duration-700">
                   <div className="flex-1 space-y-2 max-w-[70%]">
                     <div className="w-full h-2 bg-pink-500/40 rounded-full" />
                     <div className="w-3/4 h-2 bg-white/10 rounded-full" />
                   </div>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 flex-1 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Social Identity & Branding</h3>
              <p className="text-[#A0A8B8] leading-relaxed mb-8 max-w-[85%] text-sm md:text-base">Strategic brand narratives and aesthetic grid curation that turns casual scrollers into fiercely loyal customers.</p>
              <a href="/services" className="mt-auto self-start px-6 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white backdrop-blur-md group-hover:bg-purple-500/20 group-hover:border-purple-400 transition-all duration-300 inline-block text-center">Explore Service</a>
            </div>
          </div>

          {/* Card 3: Cinematic Motion Graphics (Tall) */}
          <div 
            ref={el => cardsRef.current[2] = el}
            className="md:col-span-1 md:row-span-2 relative overflow-hidden rounded-[2rem] bg-[#0A0A0F]/60 backdrop-blur-3xl border border-white/10 p-8 md:p-10 flex flex-col group transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/50"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-500/30 transition-colors"></div>
            
            <div className="flex-1 h-48 md:min-h-[250px] relative flex items-center justify-center mb-6">
              <div className="relative w-48 h-48 flex items-center justify-center group-hover:scale-110 transition-transform duration-1000">
                <div className="absolute inset-0 border border-fuchsia-500/30 rounded-full animate-ping opacity-50" style={{ animationDuration: '3s' }} />
                <div className="absolute inset-6 border border-fuchsia-500/20 rounded-full animate-ping opacity-30" style={{ animationDuration: '3s', animationDelay: '1s' }} />
                <div className="absolute inset-12 border border-purple-500/30 rounded-full" />
                <div className="w-20 h-20 bg-white/5 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(236,72,153,0.4)] z-10 pl-1.5 group-hover:bg-white/10 transition-colors">
                  <svg className="w-8 h-8 text-fuchsia-400 drop-shadow-[0_0_10px_rgba(236,72,153,0.8)]" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 flex-1 flex flex-col justify-end">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Cinematic Motion Graphics</h3>
              <p className="text-[#A0A8B8] leading-relaxed mb-8 max-w-[85%] text-sm md:text-base">Attention is currency. We craft high-retention visual storytelling, 3D motion design, and elite video editing that stops the scroll and demands attention in the first 3 seconds.</p>
              <a href="/services" className="mt-auto self-start px-6 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white backdrop-blur-md group-hover:bg-purple-500/20 group-hover:border-purple-400 transition-all duration-300 inline-block text-center">Explore Service</a>
            </div>
          </div>

          {/* Card 4: Performance Marketing (Wide) */}
          <div 
            ref={el => cardsRef.current[3] = el}
            className="md:col-span-2 relative overflow-hidden rounded-[2rem] bg-[#0A0A0F]/60 backdrop-blur-3xl border border-white/10 p-8 md:p-10 flex flex-col group transition-all duration-500 hover:-translate-y-2 hover:border-purple-500/50"
          >
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-purple-600/20 blur-[100px] rounded-full pointer-events-none group-hover:bg-purple-500/30 transition-colors"></div>
            
            <div className="h-48 md:h-64 relative flex items-center justify-center mb-6">
              <div className="relative flex items-end gap-4 md:gap-6 h-32 md:h-40">
                 <div className="w-12 md:w-16 h-[40%] bg-cyan-400 rounded-t-lg relative overflow-hidden group-hover:h-[60%] transition-all duration-700 ease-out shadow-[0_0_15px_#22d3ee]">
                     <div className="absolute inset-0 bg-white/20" />
                 </div>
                 <div className="w-12 md:w-16 h-[60%] bg-cyan-400 rounded-t-lg relative overflow-hidden group-hover:h-[80%] transition-all duration-700 ease-out delay-75 shadow-[0_0_15px_#22d3ee]">
                     <div className="absolute inset-0 bg-white/20" />
                 </div>
                 <div className="w-12 md:w-16 h-[80%] bg-cyan-400 rounded-t-lg relative overflow-hidden group-hover:h-[100%] transition-all duration-700 ease-out delay-150 shadow-[0_0_15px_#22d3ee]">
                     <div className="absolute inset-0 bg-white/20" />
                 </div>
              </div>
            </div>
            
            <div className="relative z-10 flex-1 flex flex-col">
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Performance Marketing (Meta & Google)</h3>
              <p className="text-[#A0A8B8] leading-relaxed mb-8 max-w-[85%] text-sm md:text-base">Stop burning ad spend. We engineer data-driven, conversion-focused advertising campaigns designed to dominate your niche, acquire high-quality leads, and aggressively scale your ROI.</p>
              <a href="/services" className="mt-auto self-start px-6 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-white backdrop-blur-md group-hover:bg-purple-500/20 group-hover:border-purple-400 transition-all duration-300 inline-block text-center">Explore Service</a>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
