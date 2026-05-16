import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { Network, Search, Video, Zap, Activity, Globe, Layout, MonitorPlay, Infinity as InfinityIcon, ArrowRight, PenTool, LayoutDashboard, Target, Code } from 'lucide-react';

// Holographic Service Module Card Component
const HolographicCard = ({ title, icon: Icon, delay }: { title: string, icon: any, delay: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay }}
      ref={cardRef}
      onMouseMove={handleMouseMove}
      className="group relative p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl overflow-hidden hover:-translate-y-2 transition-transform duration-500 cursor-pointer"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <div 
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{
          background: 'radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(30,144,255,0.15), transparent 40%)'
        }}
      />
      <div className="absolute inset-0 border border-[#1E90FF]/0 group-hover:border-[#1E90FF]/50 rounded-2xl transition-colors duration-500 pointer-events-none" />
      
      <Icon className="w-10 h-10 text-[#00D9FF] mb-6 drop-shadow-[0_0_10px_rgba(0,217,255,0.5)] group-hover:scale-110 transition-transform duration-500" />
      <h3 className="text-2xl font-bold text-white relative z-10">{title}</h3>
    </motion.div>
  );
};

export const Portfolio: React.FC = () => {
  return (
    <main className="relative w-full min-h-screen z-0 text-white font-sans overflow-x-hidden selection:bg-[#00D9FF] selection:text-black">
      
      {/* IMMERSIVE AI MESH BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#0B1020] to-[#050505]">
        <AnimatedBackground />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[lightgray] opacity-10" style={{ backgroundSize: '50px 50px' }}></div>
        <div className="absolute inset-0 bg-[#050505]/60 backdrop-blur-[2px]"></div>
      </div>

      {/* SECTION 1: CINEMATIC HERO & FLOATING ECOSYSTEM */}
      <section className="min-h-[90vh] pt-32 px-6 md:px-20 relative z-10 flex flex-col lg:flex-row items-center gap-12 border-b border-white/5">
        {/* Left Content (Text) */}
        <div className="flex-1 w-full relative z-10">
          <motion.h1 
            initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}
            className="text-7xl md:text-[9rem] font-black uppercase tracking-tighter leading-[0.85] relative z-10"
          >
            We Engineer <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] via-[#007BFF] to-[#8B5CF6] animate-gradient-x drop-shadow-[0_0_20px_rgba(0,217,255,0.4)]">
              Empires.
            </span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
            className="text-2xl text-[#A0A8B8] max-w-2xl mt-8 leading-relaxed font-light"
          >
            We architect futuristic digital ecosystems designed for ruthless market dominance.
          </motion.p>
        </div>

        {/* Right Content (Floating Device Ecosystem) */}
        <div className="flex-1 w-full h-[600px] relative perspective-[1000px]">
          <div className="absolute inset-0 bg-[#00D9FF]/20 blur-[150px] rounded-full pointer-events-none mix-blend-screen" />
          <div className="absolute inset-0 bg-[#8B5CF6]/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen translate-x-1/4" />
          
          <motion.div 
            animate={{ y: [0, -20, 0], rotateX: [5, 10, 5], rotateY: [-15, -10, -15] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-[10%] w-[250px] md:w-[450px] h-[300px] bg-gradient-to-br from-white/10 to-white/5 border border-white/20 rounded-2xl backdrop-blur-xl shadow-2xl flex items-center justify-center overflow-hidden z-10"
          >
             <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTE5IDE5SDBWMGgxOXYxOXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvc3ZnPg==')] pointer-events-none"></div>
             <Globe className="w-32 h-32 text-[#00D9FF]/50 animate-pulse" />
          </motion.div>
          
          <motion.div 
             animate={{ y: [0, 20, 0], rotateX: [-5, -10, -5], rotateY: [15, 10, 15] }}
             transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
             className="absolute bottom-1/4 left-[5%] md:left-[10%] w-[120px] md:w-[200px] h-[300px] bg-gradient-to-br from-[#0B1020]/80 to-[#050505]/80 border border-[#1E90FF]/30 rounded-[2rem] backdrop-blur-2xl shadow-[0_0_50px_rgba(30,144,255,0.2)] flex flex-col items-center p-4 gap-4 z-20"
          >
             <div className="w-12 h-1 rounded-full bg-white/20"></div>
             <div className="flex-1 w-full bg-white/5 rounded-xl flex items-center justify-center">
                 <Activity className="w-8 h-8 md:w-12 md:h-12 text-[#1E90FF]/60" />
             </div>
             <div className="w-full h-12 md:h-20 bg-[#1E90FF]/10 rounded-xl"></div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: CINEMATIC CASE-STUDY EXPERIENCES */}
      <section className="relative z-10 space-y-32 py-32 px-6 md:px-20 overflow-hidden">
         
         {/* Project 01 */}
         <div className="relative flex flex-col lg:flex-row items-center gap-16 group">
            <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[10rem] md:text-[25rem] font-black text-white/5 blur-[8px] pointer-events-none select-none transition-all duration-1000 group-hover:blur-[2px] group-hover:text-[#007BFF]/10 drop-shadow-2xl">01</div>
            
            <div className="flex-1 relative z-10">
               <div className="flex gap-3 mb-6">
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#00D9FF] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,217,255,0.1)]">Web Architecture</span>
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#00D9FF] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,217,255,0.1)]">Growth Systems</span>
               </div>
               <h3 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight">DMIT Know Your Talent</h3>
               <p className="text-xl text-[#A0A8B8] leading-relaxed max-w-xl">
                 A scientific career guidance platform. Backed by 12+ years of experience and a legacy of guiding 15,000+ students, we engineered a high-speed, scalable platform to match their massive offline authority.
               </p>
               <div className="flex flex-wrap gap-6 mt-8 items-center bg-white/5 p-4 rounded-xl border border-white/10 w-fit backdrop-blur-md shadow-lg">
                 <span className="text-[#00D9FF] font-bold md:text-lg">+60% Faster Performance</span> 
                 <span className="text-[#A0A8B8]">|</span> 
                 <span className="text-[#00D9FF] font-bold md:text-lg">High-Converting UI</span>
               </div>
            </div>

            <div className="flex-1 relative w-full h-[400px] perspective-[1000px]">
               <div className="absolute inset-0 bg-[#007BFF]/20 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
               <motion.div 
                 whileHover={{ rotateY: -10, rotateX: 5, scale: 1.05 }}
                 className="w-full h-full bg-[#0B1020] border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden group-hover:border-[#007BFF]/50 transition-colors duration-500 backdrop-blur-xl"
               >
                  <div className="absolute top-0 left-0 right-0 h-10 border-b border-white/10 bg-black/40 flex items-center px-4 z-10 backdrop-blur-md">
                     <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                     </div>
                  </div>
                  <div className="w-full h-full pt-10 bg-[#e8e9eb]">
                     <img src="/dmit-preview.png" alt="DMIT Project Preview" loading="lazy" className="w-full h-full object-cover object-top opacity-100 group-hover:scale-105 transition-transform duration-700" />
                  </div>
               </motion.div>
            </div>
         </div>

         {/* Project 02 */}
         <div className="relative flex flex-col-reverse lg:flex-row items-center gap-16 group pt-20">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 text-[10rem] md:text-[25rem] font-black text-white/5 blur-[8px] pointer-events-none select-none transition-all duration-1000 group-hover:blur-[2px] group-hover:text-[#8B5CF6]/10 drop-shadow-2xl">02</div>
            
            <div className="flex-1 relative w-full h-[400px] perspective-[1000px]">
               <div className="absolute inset-0 bg-[#8B5CF6]/20 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
               <motion.div 
                 whileHover={{ rotateY: 10, rotateX: 5, scale: 1.05 }}
                 className="flex gap-6 justify-center w-full h-full relative"
               >
                 <div className="w-[140px] md:w-[180px] h-[300px] md:h-[350px] bg-[#050505] border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden mt-6 group-hover:border-[#8B5CF6]/50 transition-colors duration-500 flex flex-col z-10">
                     <img src="/luxurydrop-mobile-1.png" alt="LuxuryDrop Mobile Preview 1" loading="lazy" className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                 </div>
                 <div className="w-[140px] md:w-[180px] h-[300px] md:h-[350px] bg-[#0B1020] border border-[#00D9FF]/20 rounded-[2rem] shadow-[0_0_40px_rgba(0,217,255,0.1)] overflow-hidden -mt-6 group-hover:border-[#00D9FF]/50 transition-colors duration-500 flex flex-col z-20">
                      <img src="/luxurydrop-mobile-2.png" alt="LuxuryDrop Mobile Preview 2" loading="lazy" className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                 </div>
               </motion.div>
            </div>

            <div className="flex-1 relative z-10 flex flex-col lg:items-end lg:text-right">
               <div className="flex gap-3 mb-6">
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#8B5CF6] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(139,92,246,0.1)]">Performance Marketing</span>
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#00D9FF] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,217,255,0.1)]">Brand Ecosystem</span>
               </div>
               <h3 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight">LuxuryDrop</h3>
               <p className="text-xl text-[#A0A8B8] leading-relaxed max-w-xl">
                 A lightning-fast, high-converting digital storefront designed to capture and convert premium lifestyle traffic seamlessly.
               </p>
               <div className="flex flex-wrap gap-6 mt-8 items-center bg-white/5 p-4 rounded-xl border border-white/10 w-fit backdrop-blur-md shadow-lg">
                 <span className="text-[#8B5CF6] font-bold md:text-lg">3X Better Reach</span> 
                 <span className="text-[#A0A8B8]">|</span> 
                 <span className="text-[#8B5CF6] font-bold md:text-lg">Optimized UX</span>
               </div>
            </div>
         </div>

         {/* Project 03 */}
         <div className="relative flex flex-col items-center text-center gap-12 group pt-20">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10rem] md:text-[30rem] font-black text-white/5 blur-[8px] pointer-events-none select-none transition-all duration-1000 group-hover:blur-[2px] group-hover:text-[#FFD700]/10 drop-shadow-2xl">03</div>
            
            <div className="relative z-10 flex flex-col items-center">
               <div className="flex gap-3 mb-6">
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#FFD700] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(255,215,0,0.1)]">Web Architecture</span>
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#8B5CF6] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(139,92,246,0.1)]">Cinematic Motion</span>
               </div>
               <h3 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight">NK Decor</h3>
               <p className="text-xl text-[#A0A8B8] leading-relaxed max-w-3xl">
                 An immersive digital showroom. We translated luxury interior design into a cinematic web experience.
               </p>
            </div>

            <div className="w-full relative h-[300px] md:h-[600px] perspective-[1000px] mt-10">
               <div className="absolute inset-0 bg-[#FFD700]/10 blur-[150px] rounded-full mix-blend-screen pointer-events-none" />
               <motion.div 
                 whileHover={{ scale: 1.02 }}
                 className="w-full h-full bg-[#050505] border border-[#FFD700]/20 rounded-[2rem] shadow-[0_0_100px_rgba(255,215,0,0.1)] relative overflow-hidden backdrop-blur-2xl"
               >
                 <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0B1020] to-transparent z-10 pointer-events-none"></div>
                 <div className="h-full w-full relative z-0">
                    <img src="/nkdecor-preview.png" alt="NK Decor Cinematic Web Experience" loading="lazy" className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
                 </div>
               </motion.div>
            </div>
         </div>

         {/* Project 04 */}
         <div className="relative flex flex-col lg:flex-row items-center gap-16 group pt-20">
            <div className="absolute top-1/2 left-0 -translate-y-1/2 text-[10rem] md:text-[25rem] font-black text-white/5 blur-[8px] pointer-events-none select-none transition-all duration-1000 group-hover:blur-[2px] group-hover:text-[#1E90FF]/10 drop-shadow-2xl">04</div>
            
            <div className="flex-1 relative z-10">
               <div className="flex gap-3 mb-6">
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#1E90FF] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(30,144,255,0.1)]">Funnel Engineering</span>
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#00D9FF] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,217,255,0.1)]">Lead Gen</span>
               </div>
               <h3 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight">Premium Coaching Institute</h3>
               <p className="text-xl text-[#A0A8B8] leading-relaxed max-w-xl">
                 A complete student acquisition engine. We built a high-speed landing page, created engaging video hooks for the faculty, and ran targeted ads to capture thousands of qualified student leads.
               </p>
               <div className="flex flex-wrap gap-6 mt-8 items-center bg-white/5 p-4 rounded-xl border border-white/10 w-fit backdrop-blur-md shadow-lg">
                 <span className="text-[#1E90FF] font-bold md:text-lg">200% Lead Increase</span> 
                 <span className="text-[#A0A8B8]">|</span> 
                 <span className="text-[#00D9FF] font-bold md:text-lg">CPAs Slashed</span>
               </div>
            </div>

            <div className="flex-1 relative w-full h-[400px] perspective-[1000px]">
               <div className="absolute inset-0 bg-[#1E90FF]/20 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
               <motion.div 
                 whileHover={{ rotateY: -10, rotateX: 5, scale: 1.05 }}
                 className="w-full h-full bg-[#050505] border border-white/10 rounded-2xl shadow-2xl relative overflow-hidden group-hover:border-[#1E90FF]/50 transition-colors duration-500 backdrop-blur-xl"
               >
                 <div className="absolute top-0 left-0 right-0 h-10 border-b border-white/10 bg-black/40 flex items-center px-4 z-10 backdrop-blur-md">
                     <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                     </div>
                 </div>
                 <div className="h-full w-full pt-10 relative z-0">
                    <img src="/coaching-preview.png" alt="Premium Coaching Institute" loading="lazy" className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-duration duration-700 group-hover:scale-105" />
                 </div>
               </motion.div>
            </div>
         </div>

         {/* Project 05 */}
         <div className="relative flex flex-col-reverse lg:flex-row items-center gap-16 group pt-20">
            <div className="absolute top-1/2 right-0 -translate-y-1/2 text-[10rem] md:text-[25rem] font-black text-white/5 blur-[8px] pointer-events-none select-none transition-all duration-1000 group-hover:blur-[2px] group-hover:text-[#00FF00]/10 drop-shadow-2xl">05</div>
            
            <div className="flex-1 relative w-full h-[400px] perspective-[1000px]">
               <div className="absolute inset-0 bg-[#00FF00]/10 blur-[100px] rounded-full mix-blend-screen pointer-events-none" />
               <motion.div 
                 whileHover={{ rotateY: 10, rotateX: 5, scale: 1.05 }}
                 className="w-full h-full bg-[#0B1020] border border-white/10 rounded-[2rem] shadow-[0_0_40px_rgba(0,255,0,0.1)] relative overflow-hidden group-hover:border-[#00FF00]/30 transition-colors duration-500 backdrop-blur-xl"
               >
                 <div className="absolute top-0 left-0 right-0 h-10 border-b border-white/10 bg-black/40 flex items-center px-4 z-10 backdrop-blur-md">
                     <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                        <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                     </div>
                 </div>
                 <div className="h-full w-full pt-10 bg-[#e8e9eb] relative z-0">
                    <img src="/healthcare-preview.png" alt="Trusted Healthcare Clinic" className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" />
                 </div>
               </motion.div>
            </div>

            <div className="flex-1 relative z-10 flex flex-col lg:items-end lg:text-right">
               <div className="flex gap-3 mb-6">
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#00FF00] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,255,0,0.1)]">Local Search</span>
                 <span className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-[#00D9FF] text-xs font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(0,217,255,0.1)]">Social Proof</span>
               </div>
               <h3 className="text-4xl md:text-7xl font-bold mb-6 tracking-tight">Trusted Healthcare Clinic</h3>
               <p className="text-xl text-[#A0A8B8] leading-relaxed max-w-xl">
                 Establishing immense trust for medical professionals. We designed an appointment-booking platform and edited high-quality patient testimonial videos to build social proof.
               </p>
               <div className="flex flex-wrap gap-6 mt-8 items-center bg-white/5 p-4 rounded-xl border border-white/10 w-fit backdrop-blur-md shadow-lg">
                 <span className="text-[#00FF00] font-bold md:text-lg">Top Regional Ranking</span> 
                 <span className="text-[#A0A8B8]">|</span> 
                 <span className="text-[#00D9FF] font-bold md:text-lg">Automated Bookings</span>
               </div>
            </div>
         </div>

      </section>

      {/* SECTION 3: HOLOGRAPHIC SERVICE MODULES */}
      <section className="relative px-6 md:px-20 py-32 z-10 border-t border-white/5">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Core Competencies</h2>
          <p className="text-xl text-[#A0A8B8]">Proprietary digital engines driving our clients' success.</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-[90rem] mx-auto">
          <HolographicCard title="Web Architecture" icon={Code} delay={0.1} />
          <HolographicCard title="AI Automation" icon={Zap} delay={0.2} />
          <HolographicCard title="Performance Ads" icon={Target} delay={0.3} />
          <HolographicCard title="SEO Systems" icon={Search} delay={0.4} />
          <HolographicCard title="Cinematic Editing" icon={MonitorPlay} delay={0.1} />
          <HolographicCard title="Brand Identity" icon={PenTool} delay={0.2} />
          <HolographicCard title="UX / UI Design" icon={LayoutDashboard} delay={0.3} />
          <HolographicCard title="E-Commerce Ecosystems" icon={InfinityIcon} delay={0.4} />
        </div>
      </section>

      {/* SECTION 4: LIVE TECHNOLOGY ECOSYSTEM (MARQUEE) */}
      <section className="w-full bg-[#0B1020]/80 backdrop-blur-md border-y border-white/10 py-10 my-32 overflow-hidden relative z-10 shadow-[0_0_50px_rgba(0,123,255,0.05)_inset]">
        <style>
          {`
            @keyframes techMarquee {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-tech-marquee {
              animation: techMarquee 30s linear infinite;
              display: inline-block;
              white-space: nowrap;
            }
          `}
        </style>
        <div className="animate-tech-marquee flex items-center">
          <h2 className="text-4xl md:text-[4rem] font-black uppercase tracking-widest inline-block pe-12 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/50 to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            NEXT.JS • REACT • NODE.JS • GSAP • PREMIERE PRO • FRAMER MOTION • TAILWIND • AI SYSTEMS •
          </h2>
          <h2 className="text-4xl md:text-[4rem] font-black uppercase tracking-widest inline-block pe-12 bg-clip-text text-transparent bg-gradient-to-r from-white via-white/50 to-white drop-shadow-[0_0_15px_rgba(255,255,255,0.2)]">
            NEXT.JS • REACT • NODE.JS • GSAP • PREMIERE PRO • FRAMER MOTION • TAILWIND • AI SYSTEMS •
          </h2>
        </div>
      </section>

      {/* SECTION 5: ULTIMATE RETAINER PITCH */}
      <section className="relative py-40 px-6 z-10 flex flex-col items-center text-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#8B5CF6]/10 via-[#050505] to-transparent -z-10"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8B5CF6]/20 blur-[200px] rounded-full pointer-events-none -z-10 animate-pulse-slow"></div>
        
        <h2 className="text-5xl md:text-8xl font-black uppercase tracking-tighter mb-8 leading-[0.9] drop-shadow-[0_0_20px_rgba(139,92,246,0.3)]">
          The Ultimate <br/> Digital Retainer.
        </h2>
        
        <p className="text-xl md:text-3xl text-[#A0A8B8] max-w-4xl mb-16 leading-relaxed font-light">
          Stop managing a scattered team of freelancers. We provide top-tier web development, cinematic video editing, and ruthless performance marketing under one roof. One team. One vision. Absolute dominance.
        </p>

        <Link 
          to="/contact"
          className="relative px-12 py-6 bg-white text-black font-black uppercase tracking-widest rounded-full overflow-hidden group hover:scale-105 transition-transform duration-300 transform-gpu"
        >
           <span className="relative z-10">Apply For Retainer</span>
           <div className="absolute inset-0 border-[3px] border-transparent group-hover:border-black/10 rounded-full transition-all duration-300"></div>
           <div className="absolute -left-[100%] top-0 h-full w-[200%] bg-gradient-to-r from-transparent via-white/90 to-transparent skew-x-12 group-hover:animate-[shimmer_1.5s_infinite] pointer-events-none"></div>
           <div className="absolute inset-0 bg-[#00D9FF] opacity-0 group-hover:opacity-10 transition-opacity duration-300 shadow-[0_0_50px_rgba(0,217,255,0.5)_inset]"></div>
        </Link>
      </section>

      {/* SECTION 6: MASSIVE FINAL CTA */}
      <section className="min-h-[70vh] flex flex-col items-center justify-center text-center relative z-50 pointer-events-auto overflow-hidden bg-[#050505]/60 backdrop-blur-md border-t border-white/5 px-6 pt-20 pb-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,123,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,123,255,0.05)_1px,transparent_1px)] bg-[lightgray] opacity-20 pointer-events-none -z-10" style={{ backgroundSize: '40px 40px' }}></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#007BFF]/20 blur-[200px] rounded-full pointer-events-none -z-10"></div>
        
        <h2 className="text-6xl md:text-8xl font-black mb-8 tracking-tighter uppercase leading-[0.9]">
          Ready To Engineer Your <br/>
          <span className="text-[#007BFF] drop-shadow-[0_0_30px_rgba(0,123,255,0.4)]">Digital Empire?</span>
        </h2>
        
        <p className="text-xl text-[#A0A8B8] max-w-3xl mb-12 leading-relaxed">
          Let's build futuristic websites, cinematic content systems, AI automation workflows, and premium digital ecosystems designed for growth.
        </p>

        <div className="relative z-50 flex flex-col sm:flex-row gap-6 pointer-events-auto">
           <a
             href="https://wa.me/919371498275?text=Hello%20GrowthGrid%20Digital,%20I%20want%20to%20start%20a%20project."
             target="_blank"
             rel="noopener noreferrer"
             className="relative z-50 cursor-pointer px-8 py-4 bg-[#00D9FF] text-black font-bold uppercase tracking-wider rounded-lg hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] hover:scale-105 transition-all flex items-center justify-center gap-2"
           >
             START YOUR PROJECT
             <ArrowRight className="w-5 h-5" />
           </a>
           <a 
             href="/contact" 
             className="relative z-50 cursor-pointer px-8 py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wider rounded-lg hover:bg-white/5 hover:border-white/40 transition-all flex items-center justify-center gap-2"
           >
             BOOK STRATEGY CALL
           </a>
        </div>
      </section>

      {/* SECTION 7: FUTURISTIC SYSTEM TERMINAL (FOOTER) */}
      <footer className="bg-[#020202] py-20 px-6 md:px-20 border-t border-[#1E90FF]/20 relative overflow-hidden z-20 font-mono">
         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTE5IDE5SDBWMGgxOXYxOXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvc3ZnPg==')] pointer-events-none"></div>
         <div className="absolute left-0 bottom-0 w-full h-[150px] bg-gradient-to-t from-[#1E90FF]/5 to-transparent pointer-events-none"></div>
         
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between gap-12 relative z-10 text-[#A0A8B8] text-sm">
            <div className="flex flex-col gap-4 max-w-sm">
               <span className="text-white font-bold text-2xl uppercase tracking-widest font-sans drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
                 GrowthGrid.
               </span>
               <p className="leading-relaxed text-xs">
                 Elite engineers of digital ecosystems, architecting scalable web platforms, cinematic content, and data-driven ad funnels for modern brands.
               </p>
               <a href="mailto:growthgriddigital@gmail.com" className="text-[#1E90FF] hover:underline hover:text-[#00D9FF] transition-colors mt-2">
                 growthgriddigital@gmail.com
               </a>
            </div>
            
            <div className="flex gap-16">
               <div className="flex flex-col gap-3">
                  <span className="text-white font-bold mb-2 uppercase tracking-widest text-xs">Navigation_</span>
                  <Link to="/" className="hover:text-white transition-colors">/home</Link>
                  <Link to="/services" className="hover:text-white transition-colors">/services</Link>
                  <Link to="/portfolio" className="text-[#00D9FF] hover:text-white transition-colors">/portfolio</Link>
                  <Link to="/contact" className="hover:text-white transition-colors">/contact</Link>
               </div>
               <div className="flex flex-col gap-3">
                  <span className="text-white font-bold mb-2 uppercase tracking-widest text-xs">Legal_</span>
                  <Link to="/privacy-policy" className="hover:text-white transition-colors">/privacy_policy</Link>
                  <Link to="/terms-of-service" className="hover:text-white transition-colors">/terms_of_service</Link>
               </div>
            </div>

            <div className="flex flex-col md:justify-end items-start md:items-end mt-8 md:mt-0">
               <span className="flex items-center gap-2 font-mono text-sm text-[#25D366] bg-[#25D366]/10 px-4 py-2 rounded-full border border-[#25D366]/20">
                  <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse drop-shadow-[0_0_5px_#25D366]"></span>
                  SYSTEM ONLINE
               </span>
               <span className="mt-4 text-xs opacity-50">© {new Date().getFullYear()} GrowthGrid Digital</span>
            </div>
         </div>
      </footer>
      
      <style>
        {`
          @keyframes shimmer {
             0% { transform: translateX(-100%) skewX(12deg); }
             100% { transform: translateX(200%) skewX(12deg); }
          }
        `}
      </style>

    </main>
  );
};
