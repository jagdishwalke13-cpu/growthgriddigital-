import React from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

import virendraImg from '../assets/images/regenerated_image_1778863903631.png';
import mrunalImg from '../assets/images/regenerated_image_1778863907774.png';
import ramImg from '../assets/images/regenerated_image_1778863912804.png';

export const About: React.FC = () => {
  return (
    <main className="relative w-full min-h-screen bg-[#050505]/70 backdrop-blur-sm text-white font-sans overflow-x-hidden selection:bg-[#8B5CF6] selection:text-white">
      
      {/* SECTION 1: ABOUT HERO (THE MANIFESTO) */}
      <section className="min-h-[90vh] flex flex-col justify-center items-start px-6 md:px-20 relative z-20 pt-32 pb-20">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#00D9FF]/15 blur-[150px] rounded-full pointer-events-none -z-10"></div>
        
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#00D9FF] text-sm font-bold tracking-[0.3em] uppercase mb-8 block font-display"
        >
          Who We Are
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-[8rem] font-extrabold tracking-tighter mb-8 leading-[0.9] uppercase font-display"
        >
          We Don't Just <br/> Build. <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6]">We Scale.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#A0A8B8] text-xl md:text-2xl max-w-4xl leading-relaxed font-light"
        >
          GrowthGrid Digital is an elite collective of engineers, strategists, and creators. We architect high-performance digital ecosystems designed for one singular purpose: Absolute Market Dominance.
        </motion.p>
      </section>

      {/* SECTION 2: COMPANY PHILOSOPHY (EDITORIAL TEXT) */}
      <section className="py-32 px-6 md:px-20 border-b border-white/5 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-start">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold md:sticky top-32 font-display">The Philosophy.</h2>
          </div>
          <div>
            <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight font-display tracking-tight text-white">
              Code meets Creativity.<br className="hidden md:block"/> Logic meets Emotion.
            </h3>
            <p className="text-[#A0A8B8] text-lg md:text-xl mb-6 leading-relaxed font-light">
              We believe that a beautiful website is useless if it doesn't convert, and a high-converting funnel is ignored if it lacks aesthetic appeal. Our philosophy bridges the gap between raw engineering and cinematic storytelling.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: THE CORE TEAM (GLASSMORPHISM CARDS) */}
      <section className="py-32 px-6 md:px-20 border-b border-white/5 relative z-20">
        <h2 className="text-5xl md:text-7xl font-extrabold mb-16 text-center font-display tracking-tight">
          The Minds Behind <br/><span className="text-[#8B5CF6]">The Magic.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-transform duration-500">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
               <img src={virendraImg} alt="Virendra Walke" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/30 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                  <h3 className="text-3xl font-bold font-display mb-2 text-white">Virendra Walke</h3>
                  <span className="text-[#00D9FF] text-xs font-bold tracking-widest uppercase block font-display">Technical Lead & Web Engineer</span>
               </div>
            </div>
            <div className="p-8 pt-6 text-left">
               <p className="text-[#A0A8B8] leading-relaxed">The architect. A full-stack developer and digital strategist obsessed with scalable architecture, clean code, and building high-performance digital infrastructure.</p>
            </div>
          </div>
          
          <div className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-transform duration-500">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
               <img src={mrunalImg} alt="Mrunal Chilurkar" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/30 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                  <h3 className="text-3xl font-bold font-display mb-2 text-white">Mrunal Chilurkar</h3>
                  <span className="text-[#8B5CF6] text-xs font-bold tracking-widest uppercase block font-display">Business Strategy & Client Relations</span>
               </div>
            </div>
            <div className="p-8 pt-6 text-left">
               <p className="text-[#A0A8B8] leading-relaxed">The negotiator. A sharp legal mind (4th-year law student) and master communicator who ensures seamless project execution, top-level client operations, and strategic scaling.</p>
            </div>
          </div>
          
          <div className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] overflow-hidden hover:-translate-y-2 transition-transform duration-500">
            <div className="relative w-full aspect-[4/5] overflow-hidden">
               <img src={ramImg} alt="Ram Chilurkar" className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100" />
               <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/30 to-transparent"></div>
               <div className="absolute bottom-0 left-0 p-8 w-full z-10">
                  <h3 className="text-3xl font-bold font-display mb-2 text-white">Ram Chilurkar</h3>
                  <span className="text-[#00D9FF] text-xs font-bold tracking-widest uppercase block font-display">Lead Video Editor & Motion Designer</span>
               </div>
            </div>
            <div className="p-8 pt-6 text-left">
               <p className="text-[#A0A8B8] leading-relaxed">The creative powerhouse. Handling multiple B2B contracts with advanced motion graphic skills that consistently outpace industry veterans. He dictates the visual pulse of the brands we build.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: OUR DIGITAL ECOSYSTEM (BENTO GRID) */}
      <section className="py-32 px-6 md:px-20 relative z-20">
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-[100rem] mx-auto">
          <div className="md:col-span-2 bg-[#0A0A0F] border border-[#00D9FF]/20 rounded-[2rem] p-10 md:p-14 hover:border-[#00D9FF]/40 transition-colors group">
            <h3 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-6 font-display text-white group-hover:text-[#00D9FF] transition-colors leading-tight tracking-tight">The Ecosystem Interconnected.</h3>
            <p className="text-[#A0A8B8] text-lg leading-relaxed max-w-3xl">
              Web Architecture, Performance Ads, and Cinematic Video are not isolated departments. They are a single, breathing organism. A blazing fast site needs traffic. Traffic needs compelling cinematic ads. Cinematic ads need a high-converting destination. We don't sell piecemeal services; we build the entire machine.
            </p>
          </div>
          
          <div className="bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 rounded-[2rem] p-10 flex items-center justify-center text-center">
            <h3 className="text-3xl font-bold font-display text-[#8B5CF6]">Absolute Synergy.</h3>
          </div>
        </div>
      </section>

      {/* SECTION 5: HOW WE BUILD SYSTEMS (TIMELINE) */}
      <section className="py-32 px-6 md:px-20 border-b border-white/5 relative z-20">
        <h2 className="text-4xl md:text-6xl font-bold mb-20 font-display text-center relative z-10">How We Build Systems</h2>
        <div className="max-w-4xl mx-auto relative pl-4 md:pl-10">
          <div className="absolute left-[15px] top-0 bottom-0 w-1 bg-gradient-to-b from-[#00D9FF] via-[#8B5CF6] to-transparent shadow-[0_0_15px_rgba(0,217,255,0.6)]"></div>
          
          <div className="relative mb-24 pl-12 md:pl-16">
            <div className="absolute left-[-16px] md:left-[-26px] top-1 w-6 h-6 rounded-full bg-[#050505] border-4 border-[#00D9FF]"></div>
            <h4 className="text-[#00D9FF] text-sm font-bold tracking-widest uppercase mb-2 font-display">01. Deep Discovery</h4>
            <h3 className="text-3xl font-bold text-white mb-4 font-display">Understanding the market gap</h3>
            <p className="text-[#A0A8B8] text-lg leading-relaxed">We audit your current position, reverse-engineer your competitors, and identify the exact leverage points needed to dominate the vertical.</p>
          </div>
          
          <div className="relative mb-24 pl-12 md:pl-16">
            <div className="absolute left-[-16px] md:left-[-26px] top-1 w-6 h-6 rounded-full bg-[#050505] border-4 border-[#8B5CF6]"></div>
            <h4 className="text-[#8B5CF6] text-sm font-bold tracking-widest uppercase mb-2 font-display">02. Ecosystem Blueprinting</h4>
            <h3 className="text-3xl font-bold text-white mb-4 font-display">Wireframing & Strategy</h3>
            <p className="text-[#A0A8B8] text-lg leading-relaxed">Before a line of code is written, we architect the full conversion flow. We plot out exactly how a stranger becomes a high-ticket client.</p>
          </div>
          
          <div className="relative mb-24 pl-12 md:pl-16">
            <div className="absolute left-[-16px] md:left-[-26px] top-1 w-6 h-6 rounded-full bg-[#050505] border-4 border-[#00D9FF]"></div>
            <h4 className="text-[#00D9FF] text-sm font-bold tracking-widest uppercase mb-2 font-display">03. Ruthless Engineering</h4>
            <h3 className="text-3xl font-bold text-white mb-4 font-display">Coding & Editing</h3>
            <p className="text-[#A0A8B8] text-lg leading-relaxed">The build phase. Pixel-perfect, high-performance web development pairs with elite motion graphic storytelling to create a premium brand experience.</p>
          </div>
          
          <div className="relative pl-12 md:pl-16">
            <div className="absolute left-[-16px] md:left-[-26px] top-1 w-6 h-6 rounded-full bg-[#050505] border-4 border-[#8B5CF6]"></div>
            <h4 className="text-[#8B5CF6] text-sm font-bold tracking-widest uppercase mb-2 font-display">04. Deployment & Domination</h4>
            <h3 className="text-3xl font-bold text-white mb-4 font-display">Launch & Ads Scaling</h3>
            <p className="text-[#A0A8B8] text-lg leading-relaxed">We thrust the ecosystem into the wild and fuel it with highly targeted Performance Marketing. We monitor, optimize, and ruthlessly scale.</p>
          </div>
        </div>
      </section>

      {/* SECTION 6: TECHNOLOGY & CREATIVITY (TYPOGRAPHIC EXPLOSION) */}
      <section className="py-24 bg-[#8B5CF6] text-black px-6 md:px-20 overflow-hidden transform -skew-y-2 relative z-20 group">
        <div className="flex w-[200%] animate-marquee">
           <h2 className="text-[12vw] md:text-[6vw] font-black uppercase whitespace-nowrap tracking-tighter px-8">
            Next.js / Premiere Pro / Meta Ads / Tailwind / After Effects / React / Webflow / GSAP /
          </h2>
          <h2 className="text-[12vw] md:text-[6vw] font-black uppercase whitespace-nowrap tracking-tighter px-8">
            Next.js / Premiere Pro / Meta Ads / Tailwind / After Effects / React / Webflow / GSAP /
          </h2>
        </div>
      </section>

      {/* SECTION 7: BEHIND THE PROCESS (RAW TEXT BLOCK) */}
      <section className="py-32 px-6 md:px-20 bg-black/20 backdrop-blur-sm relative z-20">
        <div className="max-w-4xl mx-auto text-center border-l-4 border-r-4 border-[#00D9FF]/20 px-8 py-16">
           <p className="text-2xl md:text-4xl text-[#A0A8B8] font-light leading-relaxed font-display">
             "It takes 100 bad ideas to find the perfect one. We spend hours optimizing a single line of code for a 0.1s faster load time. We render videos 20 times to get the motion curve exactly right. <strong className="text-white font-bold italic">Perfection isn't an accident; it's an obsession.</strong>"
           </p>
        </div>
      </section>

      {/* SECTION 8: VISION / FUTURE (GLOWING TEXT) */}
      <section className="min-h-[60vh] flex items-center justify-center text-center px-6 relative z-20">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/5 to-transparent blur-[120px] -z-10"></div>
        <h2 className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 font-display tracking-tight leading-[1.1]">
          The future belongs to brands that adapt.<br/>
          We are building that future today.
        </h2>
      </section>

      {/* SECTION 9: WHY GROWTHGRID EXISTS (THE ORIGIN) */}
      <section className="py-32 px-6 md:px-20 border-t border-white/5 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start max-w-[100rem] mx-auto">
          <div>
            <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight">Why We <br/><span className="text-[#8B5CF6]">Started.</span></h2>
          </div>
          <div>
            <p className="text-xl md:text-2xl text-[#A0A8B8] leading-relaxed font-light">
              We saw too many incredible businesses burning money on outdated agencies that delivered slow websites and boring creatives. GrowthGrid was born to disrupt the mediocre. We exist to give serious brands the firepower they need to obliterate their competition.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA (THE INVITATION) */}
      <section className="relative w-full py-40 flex flex-col items-center justify-center text-center px-6 border-t border-white/10 overflow-hidden">
        {/* Ambient Glow */}
        <div className="absolute inset-0 m-auto w-[90vw] md:w-[60vw] h-[90vw] md:h-[60vw] bg-[#00D9FF] opacity-[0.1] blur-[150px] rounded-full pointer-events-none -z-10 animate-pulse-slow"></div>
        
        <h2 className="text-6xl md:text-8xl lg:text-9xl font-black text-white mb-8 font-display tracking-tighter">
          Let's Build <span className="text-[#00D9FF]">Together.</span>
        </h2>
        
        <p className="text-[#A0A8B8] text-xl max-w-2xl mx-auto mb-12">
          Visit us at Plot No. 18, Latakunj, Behind Kalyan Jewellers, Abhyankar Nagar, Nagpur – 440010, or book a strategy call right now.
        </p>
        
        <Link 
          to="/contact" 
          className="inline-block px-12 py-6 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] text-black font-extrabold text-xl hover:scale-105 transition-transform shadow-[0_0_50px_rgba(0,217,255,0.4)] tracking-wide font-display"
        >
          Book Your Strategy Call
        </Link>
      </section>

    </main>
  );
};
