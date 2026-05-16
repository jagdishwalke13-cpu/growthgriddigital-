import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const processSteps = [
  {
    number: '01',
    title: 'Discovery',
    text: 'Deep-dive into your brand, market gaps, and goals to engineer a bulletproof digital blueprint.',
    color: '#00D9FF'
  },
  {
    number: '02',
    title: 'Architecture',
    text: 'Designing high-converting, wireframed ecosystems focused on aesthetic dominance and user psychology.',
    color: '#10B981'
  },
  {
    number: '03',
    title: 'Engineering',
    text: 'Writing clean, scalable code using Next.js & modern stacks. Zero templates, pure performance.',
    color: '#8B5CF6'
  },
  {
    number: '04',
    title: 'Launch & Scale',
    text: 'Deployment, aggressive SEO optimization, and integrating marketing systems to scale your ROI.',
    color: '#EC4899'
  }
];

export const ProcessTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const desktopLineRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Desktop line animation
      gsap.fromTo(desktopLineRef.current,
        { scaleX: 0, transformOrigin: 'left center' },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Mobile line animation
      gsap.fromTo(mobileLineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      // Cards staggered entrance
      gsap.fromTo(cardsRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 50%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full py-24 bg-[#050505]/70 backdrop-blur-sm flex flex-col items-center z-20">
      
      {/* Header */}
      <div className="text-center px-6 w-full max-w-4xl mx-auto flex flex-col items-center mb-16 relative z-10">
        <span className="text-[#00D9FF] text-sm font-bold tracking-widest uppercase mb-4 block">HOW WE BUILD EMPIRES</span>
        <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight mb-6 text-center font-display">
          The Engineering Process.
        </h2>
        <p className="text-[#A0A8B8] text-base text-center max-w-2xl px-6">
          A transparent, battle-tested framework designed to take you from concept to a dominating digital presence.
        </p>
      </div>

      {/* The Compact Timeline Grid (Circuit Layout) */}
      <div className="relative w-full max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6 mt-8">
        
        {/* The Connecting Glow Line (The Circuit) */}
        {/* Desktop Line */}
        <div 
          ref={desktopLineRef}
          className="hidden md:block absolute top-[40px] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-[#00D9FF] to-transparent opacity-30 pointer-events-none z-0"
        />
        {/* Mobile Line */}
        <div 
          ref={mobileLineRef}
          className="block md:hidden absolute top-0 left-[38px] w-[2px] h-full bg-gradient-to-b from-transparent via-[#8B5CF6] to-transparent opacity-30 pointer-events-none z-0"
        />

        {/* The 4 Process Nodes */}
        {processSteps.map((step, index) => (
          <div 
            key={index}
            ref={el => cardsRef.current[index] = el}
            className="relative bg-[#0A0A0F]/80 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 pt-12 mt-4 md:mt-0 transition-all duration-300 hover:-translate-y-2 hover:border-[#00D9FF]/50 group z-10"
          >
            {/* The Node (The Number Badge) */}
            <div 
              className="absolute -top-6 left-6 md:left-1/2 md:-translate-x-1/2 w-12 h-12 rounded-full bg-[#050505] border-2 border-[#00D9FF] flex items-center justify-center text-[#00D9FF] font-bold text-lg shadow-[0_0_15px_rgba(0,217,255,0.4)] group-hover:bg-[#00D9FF] group-hover:text-black transition-colors duration-300"
            >
              {step.number}
            </div>

            <h3 className="text-white text-xl font-bold mb-2">
              {step.title}
            </h3>
            <p className="text-[#A0A8B8] text-sm leading-relaxed">
              {step.text}
            </p>
          </div>
        ))}

      </div>
    </section>
  );
};
