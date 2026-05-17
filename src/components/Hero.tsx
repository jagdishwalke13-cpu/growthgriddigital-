import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { DeviceShowcase } from './DeviceShowcase';

export const Hero: React.FC = () => {
    const flipWords = [
      "Websites",
      "AI Systems",
      "Brands",
      "Experiences",
      "Automations",
      "Funnels"
    ];
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % flipWords.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen pt-24 px-6 sm:px-12 flex flex-col justify-center items-center z-10">
      <div className="max-w-[1400px] w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        
        {/* Left Content */}
        <motion.div 
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="flex-1 flex flex-col gap-6 order-1 lg:order-1 pt-12 lg:pt-0 max-w-[600px] text-center lg:text-left z-10"
        >
          
          {/* Heading */}
          <h1 
            className="font-display font-medium text-white leading-[1.05] tracking-tight flex flex-col gap-1 items-center lg:items-start text-center lg:text-left" 
            style={{ fontSize: 'clamp(3rem, 5vw, 6rem)' }}
          >
            <span>We Build</span>
            <div className="h-[1.1em] w-full grid place-items-center lg:place-items-start relative overflow-visible">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={wordIndex}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="text-[var(--cyan-accent)] text-glow whitespace-nowrap"
                  style={{ gridArea: "1 / 1" }}
                >
                  {flipWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
            <span>That Grow Brands.</span>
          </h1>

          {/* Description */}
          <p className="text-[17px] sm:text-[19px] text-[var(--text-secondary)] font-sans leading-relaxed tracking-wide mx-auto lg:mx-0 max-w-[600px]">
            GrowthGrid Digital builds premium futuristic websites, AI automation systems, 
            cinematic brand experiences, and high-converting digital ecosystems for modern businesses.
          </p>

          {/* Buttons */}
          <div className="mt-4 flex flex-col sm:flex-row items-center lg:items-start justify-center lg:justify-start gap-4">
            <button 
              onClick={() => {
                const section = document.querySelector('section:nth-of-type(4)');
                if (section) section.scrollIntoView({ behavior: 'smooth' });
              }}
              className="relative px-8 py-4 rounded-xl font-medium text-white tracking-wide transition-all border border-[var(--cyan-accent)] shadow-[inset_0_0_20px_rgba(0,217,255,0.2),_0_0_20px_rgba(0,217,255,0.4)] hover:shadow-[inset_0_0_30px_rgba(0,217,255,0.4),_0_0_30px_rgba(0,217,255,0.6)] w-full sm:w-auto overflow-hidden group" style={{ background: '#050505' }}>
              <div className="absolute inset-0 bg-[var(--cyan-accent)]/10 group-hover:bg-[var(--cyan-accent)]/20 transition-colors" />
              <span className="relative z-10">Start Your Project</span>
            </button>
            <Link
              to="/portfolio"
              className="relative px-8 py-4 rounded-xl font-medium text-white tracking-wide transition-all border border-[var(--border-color)] hover:border-white hover:text-white hover:bg-white/5 w-full sm:w-auto inline-block text-center cursor-pointer"
            >
              View Our Work
            </Link>
          </div>
        </motion.div>

        {/* Right Content - 3D Device Ecosystem */}
        <div className="hero-visuals flex-1 w-full order-2 lg:order-2 flex justify-center items-center perspective-[2000px] overflow-visible pb-12 lg:pb-0" style={{ transformStyle: 'preserve-3d' }}>
          <DeviceShowcase />
        </div>

      </div>
    </section>
  );
};
