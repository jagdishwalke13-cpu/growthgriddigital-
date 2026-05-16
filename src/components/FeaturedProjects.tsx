import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 'artcarnival',
    num: '01',
    title: 'The Art Carnival',
    themeColor: '#EC4899',
    tag: 'Complete Digital Event Ecosystem',
    tagColor: 'text-[#00D9FF]',
    tagBg: 'bg-[#00D9FF]/5 border-[#00D9FF]/30',
    desc: 'An end-to-end event management platform. Blending holographic aesthetics with robust backend engineering to handle massive concurrent traffic, ticketing, and real-time analytics.',
    chips: ['Full-Stack', 'Payment API', 'PostgreSQL', 'Real-time Analytics'],
    vibeClasses: 'from-[#00D9FF]/20 via-blue-900/20 to-transparent',
    glowColor: 'bg-blue-500/20',
    url: 'https://www.theartcarnival.in/'
  },
  {
    id: 'dmit',
    num: '02',
    title: 'DMIT Know Your Talent',
    themeColor: '#00D9FF',
    tag: 'Educational Growth Platform',
    tagColor: 'text-[#00D9FF]',
    tagBg: 'bg-[#00D9FF]/5 border-[#00D9FF]/30',
    desc: 'A futuristic digital platform designed to unlock human potential. We engineered a seamless user experience that guides users through complex assessments with clarity and precision.',
    chips: ['Premium UI/UX', 'SEO Optimized', 'React', 'Next.js'],
    vibeClasses: 'from-blue-900/40 via-[#00D9FF]/20 to-transparent',
    glowColor: 'bg-[#00D9FF]/20',
    url: 'https://dmitknowyourtalent.com/'
  },
  {
    id: 'luxurydrop',
    num: '03',
    title: 'LuxuryDrop',
    themeColor: '#8B5CF6',
    tag: 'Modern E-Commerce Experience',
    tagColor: 'text-purple-400',
    tagBg: 'bg-purple-500/5 border-purple-500/30',
    desc: 'A high-conversion e-commerce ecosystem built for speed. Featuring seamless state management, lightning-fast checkouts, and a beautifully engineered SaaS-inspired shopping flow.',
    chips: ['Fast Checkout', 'Mobile First', 'Node.js'],
    vibeClasses: 'from-purple-900/40 via-purple-600/20 to-transparent',
    glowColor: 'bg-purple-500/20',
    url: 'https://luxurydrop.in/'
  },
  {
    id: 'nkdecor',
    num: '04',
    title: 'NK Decor',
    themeColor: '#F59E0B',
    tag: 'Luxury Interior Brand',
    tagColor: 'text-amber-500',
    tagBg: 'bg-amber-500/5 border-amber-500/30',
    desc: 'A cinematic digital showroom for high-end interiors. Crafted with dark luxury aesthetics, elegant typography, and immersive scroll experiences to elevate the brand perception.',
    chips: ['Luxury UI', 'GSAP', 'Tailwind', 'High-End Responsive'],
    vibeClasses: 'from-amber-900/30 via-orange-600/10 to-transparent',
    glowColor: 'bg-amber-600/20',
    url: 'https://www.nkdecors.in/'
  }
];

export const FeaturedProjects: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) return;

    const handleScroll = () => {
      const parentRect = scrollContainer.getBoundingClientRect();
      const parentCenter = parentRect.left + parentRect.width / 2;

      const cards = scrollContainer.querySelectorAll('.project-card');
      let minDistance = Infinity;
      let centerIndex = 0;

      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const center = rect.left + rect.width / 2;
        const distance = Math.abs(center - parentCenter);

        if (distance < minDistance) {
          minDistance = distance;
          centerIndex = index;
        }
      });

      setActiveIndex(centerIndex);
    };

    scrollContainer.addEventListener('scroll', handleScroll, { passive: true });
    // Initial check
    handleScroll();
    
    // Add small delay to let layout settle
    const timeoutId = setTimeout(handleScroll, 100);

    return () => {
      scrollContainer.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, []);

  const scrollToCard = (index: number) => {
    const cards = scrollContainerRef.current?.querySelectorAll('.project-card');
    if (cards && cards[index]) {
      cards[index].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  };

  return (
    <section 
      ref={containerRef} 
      className="relative w-full overflow-hidden py-16 md:py-24 z-10 transition-colors duration-700 ease-in-out"
      style={{ 
        backgroundImage: `linear-gradient(to bottom, #050505, ${projects[activeIndex]?.themeColor ? projects[activeIndex].themeColor + '15' : '#05151A'}, #050505)` 
      }}
    >
      
      {/* Section Header */}
      <div className="max-w-7xl mx-auto px-6 mb-12 md:mb-16 text-center relative z-20">
        <h2 className="text-[#00D9FF] tracking-[0.2em] text-sm md:text-base uppercase font-bold mb-4">Masterpieces</h2>
        <h3 className="text-5xl md:text-7xl font-bold text-white font-display">Featured Digital Experiences</h3>
      </div>

      {/* Carousel Container */}
      <div className="relative w-full z-20 [mask-image:linear-gradient(to_right,transparent,black_15%,black_85%,transparent)]">
        {/* Navigation Arrows (Desktop) */}
        <div className="hidden md:block absolute left-4 lg:left-12 top-1/2 -translate-y-1/2 z-30">
          <button 
            onClick={() => scrollToCard(Math.max(0, activeIndex - 1))}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#00D9FF] transition-colors group"
            aria-label="Previous Project"
          >
            <ChevronLeft className="w-6 h-6 text-white group-hover:text-[#00D9FF] transition-colors" />
          </button>
        </div>
        <div className="hidden md:block absolute right-4 lg:right-12 top-1/2 -translate-y-1/2 z-30">
          <button 
            onClick={() => scrollToCard(Math.min(projects.length - 1, activeIndex + 1))}
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:border-[#00D9FF] transition-colors group"
            aria-label="Next Project"
          >
            <ChevronRight className="w-6 h-6 text-white group-hover:text-[#00D9FF] transition-colors" />
          </button>
        </div>

        {/* Scrollable Area */}
        <div 
          ref={scrollContainerRef}
          className="w-full relative z-10 flex flex-nowrap overflow-x-auto snap-x snap-mandatory scroll-smooth hide-scrollbar items-center py-20 px-[10vw] md:px-[30vw] gap-8 md:gap-16 [&::-webkit-scrollbar]:hidden"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            const activeColor = project.themeColor;

            return (
              <div 
                key={project.id}
                className={`project-card w-[85vw] md:w-[450px] shrink-0 snap-center rounded-[2rem] border transition-all duration-500 ease-out flex flex-col relative overflow-hidden group p-8 md:p-10 ${
                  isActive 
                    ? 'scale-100 opacity-100 z-20 shadow-2xl filter-none bg-[#050814]/80 backdrop-blur-xl' 
                    : 'scale-90 opacity-30 z-10 border-white/5 bg-[#050814]/40 grayscale-[50%] blur-[2px] cursor-pointer'
                }`}
                style={{
                  borderColor: isActive ? activeColor : 'rgba(255,255,255,0.05)',
                  boxShadow: isActive ? `inset 0 0 40px ${activeColor}20, 0 0 50px ${activeColor}15` : 'none'
                }}
                onClick={() => !isActive && scrollToCard(index)}
              >
                {/* Giant Background Number */}
                <div className="absolute top-4 right-4 text-[6rem] md:text-[8rem] font-bold opacity-[0.03] text-white leading-none pointer-events-none select-none font-display">
                  {project.num}
                </div>

                {/* Background Vibe Gradient (Radial) */}
                <div className={`absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] ${project.vibeClasses} blur-[80px] opacity-20 pointer-events-none z-[-1]`} />

                {/* Content */}
                <div className="flex flex-col h-full relative z-10">
                  <span className={`${project.tagColor} text-[10px] md:text-xs font-bold tracking-widest uppercase mb-4 block`}>
                    {project.tag}
                  </span>
                  
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 md:mb-8 font-display tracking-tight leading-[1.2]">
                    {project.title}
                  </h3>

                  <div className="space-y-4 md:space-y-6 flex-1 mb-6 md:mb-8">
                    <div>
                      <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest text-[#A0A8B8] font-bold mb-1.5 md:mb-2">Tools & Tech</h4>
                      <p className="text-xs md:text-sm text-gray-300 font-medium">
                        {project.chips.join(' • ')}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[9px] md:text-[10px] uppercase tracking-widest text-[#A0A8B8] font-bold mb-1.5 md:mb-2">Result</h4>
                      <p className="text-xs md:text-sm text-gray-400 leading-relaxed line-clamp-4">
                        {project.desc}
                      </p>
                    </div>
                  </div>

                  {/* Button */}
                  <div className="mt-auto pt-4 md:pt-6 border-t border-white/5">
                    <a 
                      href={project.url} 
                      target="_blank" 
                      rel="noreferrer"
                      className={`inline-flex items-center justify-center w-full py-3 md:py-4 text-[10px] md:text-xs font-bold tracking-widest uppercase transition-all duration-300 rounded-xl bg-white/5 backdrop-blur-md border border-white/10 group-hover:border-[#00D9FF] group-hover:bg-[#00D9FF]/10 ${isActive ? 'text-white' : 'text-gray-400'}`}
                      onClick={(e) => {
                        // Prevent navigation if card is not active
                        if (!isActive) e.preventDefault();
                      }}
                    >
                      VIEW WEBSITE 
                      <ExternalLink className="w-3.5 h-3.5 md:w-4 md:h-4 ml-2 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Swipe Indicator */}
      <div className="relative z-20 mt-2 mb-8 md:mt-6 md:mb-10 flex flex-col items-center justify-center pointer-events-none opacity-80">
        <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#A0A8B8] font-bold mb-4 flex items-center gap-3 animate-pulse">
          <span className="w-8 h-[1px] bg-gradient-to-r from-transparent to-white/30" />
          Swipe
          <span className="w-8 h-[1px] bg-gradient-to-l from-transparent to-white/30" />
        </span>
        <div className="flex gap-2 items-center">
          {projects.map((project, index) => {
            const isActive = index === activeIndex;
            return (
              <div 
                key={index} 
                className={`h-1.5 rounded-full transition-all duration-500 ease-out ${
                  isActive ? 'w-10' : 'w-3 bg-white/20'
                }`}
                style={{ 
                  backgroundColor: isActive ? project.themeColor : undefined,
                  boxShadow: isActive ? `0 0 12px ${project.themeColor}80` : undefined
                }}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
};
