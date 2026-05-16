import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Monitor, TrendingUp, ShoppingCart, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export const ServicesMatrix: React.FC = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const title1Ref = useRef<HTMLHeadingElement>(null);
  const title2Ref = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  
  const coreRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  
  const nodesRef = useRef<(HTMLDivElement | null)[]>([]);

  const services = [
    {
      title: "Professional Business Websites",
      desc: "Custom, high-speed, and mobile-friendly websites designed specifically for doctors, lawyers, and clinics. We build digital storefronts that instantly establish trust and credibility.",
      icon: Monitor,
    },
    {
      title: "SEO & Digital Growth",
      desc: "Dominate online searches. We use data-driven SEO strategies to rank your business higher on Google, ensuring you reach more potential clients and generate high-quality leads.",
      icon: TrendingUp,
    },
    {
      title: "Scalable E-Commerce Solutions",
      desc: "Launch a powerful online store. We build secure, high-converting e-commerce platforms with seamless payment gateways, optimized to maximize your sales and automate inventory.",
      icon: ShoppingCart,
    },
    {
      title: "UI/UX & Automation Systems",
      desc: "Modern, user-focused digital experiences paired with intelligent automation. We streamline your business workflows, making client bookings and inquiries completely frictionless.",
      icon: Zap,
    }
  ];

  useEffect(() => {
    if (!sectionRef.current) return;
    
    const ctx = gsap.context(() => {
      // 1. Text Animation
      const tlText = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          end: "top 25%",
          scrub: 1,
        }
      });
      
      tlText.fromTo([title1Ref.current, title2Ref.current, subtitleRef.current], 
        { opacity: 0, scale: 0.9, y: 50 },
        { opacity: 1, scale: 1, y: 0, duration: 1, stagger: 0.2, ease: "power2.out" }
      );

      // 2. Matrix Entrance & Animations
      let mm = gsap.matchMedia();

      mm.add("(min-width: 768px)", () => {
        // Desktop Animation (Timeline based on core)
        const tlMatrix = gsap.timeline({
          scrollTrigger: {
            trigger: coreRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
            once: true
          }
        });

        if (coreRef.current) {
          tlMatrix.fromTo(coreRef.current, 
            { scale: 0, opacity: 0 },
            { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.5)" }
          );
        }

        const paths = svgRef.current?.querySelectorAll('path');
        if (paths) {
          tlMatrix.fromTo(paths, 
            { strokeDasharray: 400, strokeDashoffset: 400 },
            { strokeDashoffset: 0, duration: 0.5, stagger: 0.05, ease: "power2.inOut" },
            "-=0.3"
          );
        }

        tlMatrix.fromTo(nodesRef.current,
          { scale: 0, opacity: 0, y: 30 },
          { scale: 1, opacity: 1, y: 0, duration: 0.4, stagger: 0.08, ease: "back.out(1.5)" },
          "-=0.4"
        );

        // Continuous Floating
        nodesRef.current.forEach((node, index) => {
          gsap.to(node, {
            y: "-=10",
            duration: 3 + (index * 0.5),
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut"
          });
        });
        
        if (coreRef.current) {
          gsap.to(coreRef.current, {
            y: "-=10",
            duration: 4,
            yoyo: true,
            repeat: -1,
            ease: "sine.inOut"
          });
        }
      });

      mm.add("(max-width: 767px)", () => {
        // Mobile Animation: Individual ScrollTriggers for each card
        nodesRef.current.forEach((node, index) => {
          if (!node) return;
          gsap.fromTo(node,
            { scale: 0.9, opacity: 0, y: 30 },
            {
              scale: 1, opacity: 1, y: 0, duration: 0.5, ease: "back.out(1.2)",
              scrollTrigger: {
                trigger: node,
                start: "top 85%",
                toggleActions: "play none none reverse",
                once: true
              }
            }
          );
        });
      });

    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="ecosystem" ref={sectionRef} className="relative mt-12 md:mt-24 py-16 md:py-32 w-full max-w-7xl mx-auto px-4 z-10">
      
      {/* 1. Cinematic Heading */}
      <div className="text-center mb-16 md:mb-24 relative z-20">
        <h2 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-6 font-display" style={{ fontFamily: "'Clash Display', sans-serif" }}>
          <div ref={title1Ref}>Beyond Websites.</div>
          <div ref={title2Ref} className="text-transparent bg-clip-text bg-gradient-to-r from-white to-[#1E90FF]">We Build Digital Empires.</div>
        </h2>
        <p ref={subtitleRef} className="text-[#A0A8B8] text-xl max-w-[600px] mx-auto leading-relaxed">
          Helping doctors, clinics, and modern businesses build a credible, high-converting online presence.
        </p>
      </div>

      {/* 2. & 3. Ecosystem Matrix */}
      <div className="relative w-full pt-10">
        
        {/* SVG Connections Layer */}
        <svg ref={svgRef} className="absolute inset-0 w-full h-full pointer-events-none z-0 hidden md:block" style={{ filter: 'drop-shadow(0 0 5px rgba(0, 217, 255, 0.2))' }}>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M50 50 Q 25 50 20 25" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" className="matrix-path" />
            <path d="M50 50 Q 75 50 80 25" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" className="matrix-path" />
            <path d="M50 50 Q 25 50 20 75" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" className="matrix-path" />
            <path d="M50 50 Q 75 50 80 75" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="0.5" className="matrix-path" />
          </svg>
        </svg>

        {/* Orbiting Nodes & Core (Strict 3-Column Grid Layout) */}
        <div className="w-full max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-8 md:gap-x-12 lg:gap-x-20 items-center relative z-10">
          
          {/* Left Column (Services 1 & 3) */}
          <div className="flex flex-col gap-8 md:gap-32">
            {[0, 2].map(index => {
              const service = services[index];
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  ref={el => nodesRef.current[index] = el}
                  className="flex flex-col p-8 rounded-2xl bg-[rgba(12,18,35,0.6)] backdrop-blur-xl border border-[rgba(255,255,255,0.08)] transition-all duration-300 hover:border-[#00D9FF] hover:-translate-y-2 group"
                  onMouseEnter={() => {
                    const paths = svgRef.current?.querySelectorAll('path');
                    if (paths && paths[index]) {
                      (paths[index] as SVGPathElement).style.stroke = '#00D9FF';
                      (paths[index] as SVGPathElement).style.filter = 'drop-shadow(0 0 8px #00D9FF)';
                    }
                  }}
                  onMouseLeave={() => {
                    const paths = svgRef.current?.querySelectorAll('path');
                    if (paths && paths[index]) {
                      (paths[index] as SVGPathElement).style.stroke = 'rgba(255,255,255,0.1)';
                      (paths[index] as SVGPathElement).style.filter = 'none';
                    }
                  }}
                >
                  <div className="w-12 h-12 rounded-full bg-[#1E90FF]/10 flex items-center justify-center mb-6 group-hover:bg-[#1E90FF]/25 transition-colors shadow-[0_0_15px_rgba(30,144,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,217,255,0.4)]">
                    <Icon className="w-6 h-6 text-[#1E90FF]" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3 group-hover:text-[#00D9FF] transition-colors">{service.title}</h3>
                  <p className="text-[#A0A8B8] text-sm md:text-base leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>

          {/* Center Column (Core Node) */}
          <div className="hidden md:flex justify-center items-center relative z-20">
            <div 
              ref={coreRef}
              className="relative w-32 h-32 lg:w-40 lg:h-40 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(30,144,255,0.4)] backdrop-blur-[20px] bg-[#000000] border border-white/10 overflow-hidden"
              style={{ boxShadow: '0 0 60px rgba(0, 217, 255, 0.3)' }}
            >
               <img src="/logo-img.png" alt="GrowthGrid Digital logo" className="relative z-10 w-[45%] h-[45%] lg:w-[75%] lg:h-[75%] object-contain" />
               <div className="absolute inset-0 rounded-full border border-white/10 opacity-20" />
               <div className="absolute inset-0 rounded-full bg-[#1E90FF]/10 animate-ping opacity-30" style={{ animationDuration: '3s' }} />
            </div>
          </div>

          {/* Right Column (Services 2 & 4) */}
          <div className="flex flex-col gap-8 md:gap-32">
            {[1, 3].map(index => {
              const service = services[index];
              const Icon = service.icon;
              return (
                <div 
                  key={index}
                  ref={el => nodesRef.current[index] = el}
                  className="flex flex-col p-8 rounded-2xl bg-[rgba(12,18,35,0.6)] backdrop-blur-xl border border-[rgba(255,255,255,0.08)] transition-all duration-300 hover:border-[#00D9FF] hover:-translate-y-2 group"
                  onMouseEnter={() => {
                    const paths = svgRef.current?.querySelectorAll('path');
                    if (paths && paths[index]) {
                      (paths[index] as SVGPathElement).style.stroke = '#00D9FF';
                      (paths[index] as SVGPathElement).style.filter = 'drop-shadow(0 0 8px #00D9FF)';
                    }
                  }}
                  onMouseLeave={() => {
                    const paths = svgRef.current?.querySelectorAll('path');
                    if (paths && paths[index]) {
                      (paths[index] as SVGPathElement).style.stroke = 'rgba(255,255,255,0.1)';
                      (paths[index] as SVGPathElement).style.filter = 'none';
                    }
                  }}
                >
                  <div className="w-12 h-12 rounded-full bg-[#1E90FF]/10 flex items-center justify-center mb-6 group-hover:bg-[#1E90FF]/25 transition-colors shadow-[0_0_15px_rgba(30,144,255,0.2)] group-hover:shadow-[0_0_25px_rgba(0,217,255,0.4)]">
                    <Icon className="w-6 h-6 text-[#1E90FF]" />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-3 group-hover:text-[#00D9FF] transition-colors">{service.title}</h3>
                  <p className="text-[#A0A8B8] text-sm md:text-base leading-relaxed">{service.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </div>

    </section>
  );
};

