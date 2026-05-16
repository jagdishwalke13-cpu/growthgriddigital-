import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, Code, Zap, Video, MonitorPlay, Infinity as InfinityIcon, Target, Search, PenTool, LayoutDashboard, Terminal, Activity, ArrowUpRight } from 'lucide-react';
import { AnimatedBackground } from '../components/AnimatedBackground';
import { Link } from 'react-router-dom';

const SystemCard = ({ 
  title, 
  price, 
  tag, 
  features, 
  popular = false,
  glowColor = "from-white/5 to-white/5",
  borderColor = "border-white/10",
  learnMoreLink
}: { 
  title: string, 
  price: string, 
  tag: string, 
  features: string[], 
  popular?: boolean,
  glowColor?: string,
  borderColor?: string,
  learnMoreLink?: string
}) => (
  <div className={`relative flex flex-col p-8 rounded-3xl bg-white/5 backdrop-blur-xl border ${borderColor} hover:border-[#1E90FF] overflow-hidden transition-all duration-500 group`}>
    <div className={`absolute inset-0 bg-gradient-to-br ${glowColor} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`}></div>
    {popular && (
      <div className="absolute top-0 right-8 bg-[#1E90FF]/20 text-[#1E90FF] border border-[#1E90FF]/30 px-3 py-1 rounded-b-lg text-xs font-bold uppercase tracking-wider">
        Most Popular
      </div>
    )}
    <h3 className="text-2xl font-bold text-white mb-2">{title}</h3>
    <p className="text-[#1E90FF] text-sm font-medium mb-6 uppercase tracking-wider">{tag}</p>
    <div className="text-4xl font-black text-white mb-8">
      {price}
    </div>
    <div className="flex-1 space-y-4 mb-8">
      {features.map((feature, idx) => (
        <div key={idx} className="flex items-start gap-3">
          <div className="mt-1 bg-[#1E90FF]/20 p-1 rounded-full border border-[#1E90FF]/30 shrink-0">
             <div className="w-2 h-2 rounded-full bg-[#1E90FF] animate-pulse"></div>
          </div>
          <span className="text-[#A0A8B8] text-sm">{feature}</span>
        </div>
      ))}
    </div>
    <div className="flex flex-col gap-3 mt-auto relative z-10">
       {learnMoreLink ? (
         <Link to={learnMoreLink} className="w-full py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white font-medium transition-all text-center flex justify-center items-center">
           Learn More
         </Link>
       ) : (
         <button className="w-full py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 text-white font-medium transition-all">
           Learn More
         </button>
       )}
       <a 
         href={`https://wa.me/919371498275?text=Hello%20GrowthGrid%20Digital%2C%20I%20want%20to%20enroll%20in%20this%20package:%20${title}`} 
         target="_blank" 
         rel="noopener noreferrer"
         className="w-full py-3 rounded-xl bg-[#007BFF] text-white font-bold text-center hover:shadow-[0_0_30px_rgba(30,144,255,0.6)] hover:bg-[#1E90FF] border border-[#1E90FF]/50 transition-all flex justify-center items-center gap-2 group"
       >
         Enroll Package
         <ArrowUpRight className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all" />
       </a>
    </div>
  </div>
);

export const Services: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  return (
    <main className="relative w-full min-h-screen z-0 text-white font-sans overflow-x-hidden selection:bg-[#00D9FF] selection:text-black">
      
      {/* IMMERSIVE AI MESH BACKGROUND */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[lightgray] opacity-10" style={{ backgroundSize: '40px 40px' }}></div>
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#007BFF]/20 blur-[150px] rounded-full mix-blend-screen"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] bg-[#00D9FF]/10 blur-[200px] rounded-full mix-blend-screen"></div>
        <div className="absolute inset-0 bg-[#050505]/60 backdrop-blur-[2px]"></div>
        <AnimatedBackground />
      </div>

      {/* SECTION 1: HERO (THE AI CORE) */}
      <section className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 pt-20 z-10 overflow-hidden">
        {/* Holographic Core Graphic */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-white/5 rounded-full flex items-center justify-center opacity-30 animate-[spin_60s_linear_infinite] pointer-events-none">
           <div className="w-[600px] h-[600px] border border-white/10 rounded-full flex items-center justify-center border-dashed">
              <div className="w-[400px] h-[400px] border border-[#1E90FF]/30 rounded-full animate-pulse shadow-[0_0_100px_rgba(30,144,255,0.2)]"></div>
           </div>
        </div>
        
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
           <div className="w-2 h-2 rounded-full bg-[#1E90FF] animate-pulse"></div>
           <span className="text-sm font-medium tracking-widest text-[#A0A8B8] uppercase">System Initialization Complete</span>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-[9rem] font-black uppercase tracking-tighter leading-[0.9] text-white">
          Engineered <br/> 
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#00D9FF] animate-pulse">
            Digital Systems.
          </span>
        </h1>
        
        <p className="text-xl md:text-2xl text-[#A0A8B8] max-w-3xl mt-8 font-light relative z-10 leading-relaxed">
          GrowthGrid Digital builds futuristic websites, AI automation systems, cinematic brand experiences, and scalable digital ecosystems for modern businesses.
        </p>
      </section>

      {/* SECTION 2: HOLOGRAPHIC SERVICE MODULES */}
      <section className="relative px-6 md:px-20 py-32 z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          {[
            { icon: Code, title: "Web Architecture", desc: "High-performance React & Next.js systems." },
            { icon: Zap, title: "AI Automation", desc: "Intelligent workflow orchestration." },
            { icon: Video, title: "Motion Graphics", desc: "Cinematic 3D & 2D brand animation." },
            { icon: Target, title: "Brand Identity", desc: "Precision-engineered visual language." },
            { icon: Search, title: "SEO Systems", desc: "Algorithmic search dominance." },
            { icon: LayoutDashboard, title: "UI/UX", desc: "Holographic, luxury interfaces." },
            { icon: MonitorPlay, title: "Video Editing", desc: "Scroll-stopping retention editing." },
            { icon: InfinityIcon, title: "E-Commerce", desc: "Scalable revenue driving ecosystems." }
          ].map((mod, i) => (
            <div key={i} className="group relative p-8 bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden hover:border-[#1E90FF]/50 transition-all duration-500 hover:-translate-y-2 cursor-pointer" style={{ transformStyle: 'preserve-3d' }}>
               <div className="absolute inset-0 bg-gradient-to-br from-[#1E90FF]/0 to-[#1E90FF]/10 opacity-0 group-hover:opacity-100 transition-duration-500"></div>
               <mod.icon className="w-10 h-10 text-[#00D9FF] mb-6 group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] transition-all duration-500 rounded-lg" />
               <h3 className="text-2xl font-bold text-white mb-2">{mod.title}</h3>
               <p className="text-[#A0A8B8]">{mod.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 3: DIGITAL GROWTH SYSTEMS (THE SAAS PRICING ENGINE) */}
      <section className="relative px-6 md:px-20 py-24 z-10 bg-[#0B1020]/50 border-y border-white/5 backdrop-blur-xl">
         <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4">Digital Growth Systems</h2>
            <p className="text-xl text-[#A0A8B8]">Premium digital ecosystems engineered to scale.</p>
         </div>

         <div className="space-y-40 max-w-[90rem] mx-auto">
            {/* WEBSITE GROWTH SYSTEMS */}
            <div>
              <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
                 <Terminal className="w-8 h-8 text-[#00D9FF]" />
                 <h3 className="text-3xl font-bold uppercase tracking-wider text-white">Website Growth Systems</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <SystemCard 
                  title="Launch Website System" 
                  price="₹2,999" 
                  tag="Perfect For Startups & Local Businesses"
                  features={["1 Page", "Mobile Responsive", "WhatsApp Widget", "Contact Form", "Modern UI", "Fast Loading", "Basic SEO"]}
                  glowColor="from-[#007BFF]/10"
                  learnMoreLink="/services/website-systems?plan=launch"
                />
                <SystemCard 
                  title="Growth Website System" 
                  price="₹6,999" 
                  tag="Built For Growing Businesses"
                  features={["Up To 5 Pages", "Premium UI/UX", "SEO Optimization", "Google Maps", "Speed Optimization", "CMS Integration"]}
                  popular={true}
                  glowColor="from-[#1E90FF]/20 via-[#0B1020]/0 to-transparent"
                  borderColor="border-[#1E90FF]/50"
                  learnMoreLink="/services/website-systems?plan=growth"
                />
                <SystemCard 
                  title="Dominance Website System" 
                  price="₹12,999" 
                  tag="Premium Business Ecosystem"
                  features={["Up To 8 Pages", "Custom UI/UX", "Blog System", "Lead Gen Focus", "Advanced Animations", "CRM Connectivity"]}
                  glowColor="from-[#00D9FF]/10"
                  learnMoreLink="/services/website-systems?plan=dominance"
                />
              </div>
            </div>

            {/* SOCIAL GROWTH SYSTEMS */}
            <div>
              <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
                 <Activity className="w-8 h-8 text-[#00D9FF]" />
                 <h3 className="text-3xl font-bold uppercase tracking-wider text-white">Social Growth Systems</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <SystemCard 
                  title="Launch Growth System" 
                  price="₹7,999/mo" 
                  tag="Baseline Digital Presence"
                  features={["2 Platforms", "10 Premium Posts", "3 Cinematic Reels", "3 Premium Flyers", "Hashtag Strategy"]}
                  learnMoreLink="/services/social-systems?plan=launch"
                />
                <SystemCard 
                  title="Growth Engine System" 
                  price="₹9,999/mo" 
                  tag="Aggressive Engagement Driver"
                  features={["2 Platforms", "13 Premium Posts", "5 Cinematic Reels", "4 Premium Flyers", "GMB Optimization", "Community Management"]}
                  popular={true}
                  glowColor="from-[#1E90FF]/20 via-[#0B1020]/0 to-transparent"
                  borderColor="border-[#1E90FF]/50"
                  learnMoreLink="/services/social-systems?plan=growth"
                />
                <SystemCard 
                  title="Dominance Media System" 
                  price="₹14,999/mo" 
                  tag="Total Platform Takeover"
                  features={["3 Platforms", "Paid Ads Support", "Weekly Insight Reports", "Audience Scaling", "Influencer Strategy", "Daily Optimization"]}
                  learnMoreLink="/services/social-systems?plan=dominance"
                />
              </div>
            </div>

            {/* CINEMATIC EDITING SYSTEMS */}
            <div>
              <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
                 <MonitorPlay className="w-8 h-8 text-[#00D9FF]" />
                 <h3 className="text-3xl font-bold uppercase tracking-wider text-white">Cinematic Editing Systems</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <SystemCard 
                  title="Creator Edit System" 
                  price="₹2,999/mo" 
                  tag="Standard Content Engine"
                  features={["Short Form Reels", "Cinematic Cuts", "Motion Text", "Color Grading"]}
                  learnMoreLink="/services/system-details?plan=creator-edit"
                />
                <SystemCard 
                  title="Growth Motion System" 
                  price="₹5,999/mo" 
                  tag="High Retention Content"
                  features={["Premium Reels", "Advanced Transitions", "Hook-Based Editing", "Trending Audio Align", "Stock Footage Integ."]}
                  learnMoreLink="/services/system-details?plan=growth-motion"
                />
                <SystemCard 
                  title="Dominance Visual System" 
                  price="₹9,999/mo" 
                  tag="Viral Architecture"
                  features={["Cinematic Motion Graphics", "Advanced Sound Design", "Viral Style Aesthetics", "3x Revision Cycles", "Custom Overlays"]}
                  learnMoreLink="/services/system-details?plan=dominance-visual"
                />
              </div>
            </div>

            {/* META PERFORMANCE SYSTEMS */}
            <div>
               <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
                 <Target className="w-8 h-8 text-[#00D9FF]" />
                 <h3 className="text-3xl font-bold uppercase tracking-wider text-white">Meta Performance Systems</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <SystemCard 
                  title="Starter Ads System" 
                  price="₹4,999/mo" 
                  tag="Initial Ad Funnel"
                  features={["FB & IG Ads Setup", "Audience Research", "Basic Pixel Integ.", "A/B Testing Basics"]}
                  learnMoreLink="/services/system-details?plan=starter-ads"
                />
                <SystemCard 
                  title="Growth Ads Engine" 
                  price="₹9,999/mo" 
                  tag="Sales & Leads Focused"
                  features={["Conversion Campaigns", "Retargeting Infrastructure", "Creative Strategy & Scoping", "Lookalike Audiences"]}
                  learnMoreLink="/services/system-details?plan=growth-ads"
                />
                <SystemCard 
                  title="Dominance Ads System" 
                  price="₹19,999/mo" 
                  tag="Maximum Budget Scaling"
                  features={["Advanced Multi-Stage Funnels", "Daily Optimization & Scaling", "Premium Tracking Dashboard", "Advanced Custom API Events"]}
                  learnMoreLink="/services/system-details?plan=dominance-ads"
                />
              </div>
            </div>

            {/* SEARCH GROWTH SYSTEMS */}
            <div>
               <div className="flex items-center gap-4 mb-10 border-b border-white/10 pb-4">
                 <Search className="w-8 h-8 text-[#00D9FF]" />
                 <h3 className="text-3xl font-bold uppercase tracking-wider text-white">Search Growth Systems</h3>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <SystemCard 
                  title="Search Launch System" 
                  price="₹4,999/mo" 
                  tag="Foundational Visibility"
                  features={["Search Ads Setup", "Keyword Research", "Ad Copywriting", "Negative Keyword Mgt"]}
                  learnMoreLink="/services/system-details?plan=search-launch"
                />
                <SystemCard 
                  title="Search Growth Engine" 
                  price="₹9,999/mo" 
                  tag="Aggressive Acquisition"
                  features={["Search & Display Network", "Conversion Optimization", "Competitor Bidding", "Landing Page Audits"]}
                  learnMoreLink="/services/system-details?plan=search-growth"
                />
                <SystemCard 
                  title="Search Dominance System" 
                  price="₹19,999/mo" 
                  tag="Total SERP Takeover"
                  features={["Advanced Search Intents", "Daily Bid Optimization", "Performance Max Scaling", "Custom Data Studio Reporting"]}
                  learnMoreLink="/services/system-details?plan=search-dominance"
                />
              </div>
            </div>

         </div>
      </section>

      {/* SECTION 4: EXECUTION PROTOCOL (AI WORKFLOW INITIALIZATION) */}
      <section className="relative px-6 md:px-20 py-32 z-10 bg-[#050505]/60 backdrop-blur-sm">
        <div className="text-center mb-24">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tight mb-4 text-white">Execution Protocol</h2>
            <p className="text-xl text-[#A0A8B8]">System Workflow Initialization.</p>
        </div>
        
        <div className="max-w-4xl mx-auto relative border-l-2 border-[#1E90FF]/30 pl-10 md:pl-16 space-y-24">
           {[
             { step: "01", title: "Deep Audit", desc: "Analyzing current market infrastructure, detecting vulnerabilities in competitor funnels, and locating prime opportunities for aggressive takeover." },
             { step: "02", title: "System Blueprint", desc: "Structuring the web architecture, performance ad funnel logic, and designing the high-fidelity social identity matrix." },
             { step: "03", title: "Ruthless Execution", desc: "Writing optimized code, deploying advanced tracking scripts, editing cinematic cuts, and rendering high-converting visuals." },
             { step: "04", title: "Scale & Dominate", desc: "Activating campaigns, monitoring real-time backend analytics, and applying algorithmic optimization for hyper-scaled ROI." }
           ].map((proto, idx) => (
              <div key={idx} className="relative group">
                 {/* Glowing Node */}
                 <div className="absolute -left-[49px] md:-left-[73px] top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#050505] border-2 border-[#1E90FF] shadow-[0_0_20px_rgba(30,144,255,0.5)] flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-[#00D9FF] group-hover:animate-ping"></div>
                 </div>
                 
                 <div className="p-8 border border-white/5 bg-white/5 rounded-2xl backdrop-blur-md group-hover:bg-white/10 group-hover:border-[#1E90FF]/30 transition-all">
                   <div className="text-[#1E90FF] text-xl font-black uppercase tracking-widest mb-2">Phase {proto.step}</div>
                   <h3 className="text-3xl font-bold text-white mb-4">{proto.title}</h3>
                   <p className="text-[#A0A8B8] text-lg leading-relaxed">{proto.desc}</p>
                 </div>
              </div>
           ))}
        </div>
      </section>

      {/* SECTION 5: LIVE TECHNOLOGY ECOSYSTEM (MARQUEE) */}
      <section className="w-full py-20 bg-[#0B1020]/60 backdrop-blur-sm text-[#1E90FF] overflow-hidden flex border-y border-white/5 relative z-10">
        <style>
          {`
            @keyframes marqueeTech {
              0% { transform: translateX(0%); }
              100% { transform: translateX(-50%); }
            }
            .animate-marquee-tech {
              animation: marqueeTech 25s linear infinite;
              display: inline-block;
              white-space: nowrap;
            }
          `}
        </style>
        <div className="animate-marquee-tech whitespace-nowrap flex items-center shadow-[0_0_50px_rgba(30,144,255,0.1)_inset]">
          <h2 className="text-[4rem] font-black uppercase tracking-widest inline-block pe-[5vw] drop-shadow-[0_0_20px_rgba(30,144,255,0.3)]">
            NEXT.JS • REACT • NODE.JS • GSAP • PREMIERE PRO • FRAMER MOTION • TAILWIND • AI SYSTEMS •
          </h2>
          <h2 className="text-[4rem] font-black uppercase tracking-widest inline-block pe-[5vw] drop-shadow-[0_0_20px_rgba(30,144,255,0.3)]">
            NEXT.JS • REACT • NODE.JS • GSAP • PREMIERE PRO • FRAMER MOTION • TAILWIND • AI SYSTEMS •
          </h2>
        </div>
      </section>

      {/* SECTION 6: SERVICE INTELLIGENCE DATABASE (FAQ) */}
      <section className="relative px-6 md:px-20 py-32 z-10 bg-[#050505]/60 backdrop-blur-sm min-h-[60vh]">
         <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight mb-4 text-white">Service Intelligence</h2>
            <p className="text-[#A0A8B8]">Knowledge Base & Data Access.</p>
         </div>

         <div className="max-w-3xl mx-auto space-y-4">
            {[
              { q: "Is the ad budget included in the Performance Marketing fee?", a: "No, our systems strictly bill for architectural strategy and active management. Operational capital for the actual ad spend is injected directly via the client's Meta/Google accounts." },
              { q: "Do you provide custom infrastructure for Enterprise projects?", a: "Affirmative. For complex enterprise-grade web applications, aggressive market-takeover ad ecosystems, or bulk cinematic production, please arrange a consultation for a custom blueprint." },
              { q: "How long does system deployment take?", a: "Standard Launch systems are deployed within 7-10 business days. Dominance and Custom ecosystems require rigorous testing and scale accordingly, typically launching in 3-4 weeks." }
            ].map((faq, idx) => (
               <div key={idx} className="bg-[#0B1020]/50 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md transition-all duration-300">
                  <button 
                    onClick={() => setActiveFaq(activeFaq === idx ? null : idx)}
                    className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                  >
                     <span className="text-lg font-bold text-white">{faq.q}</span>
                     <ChevronDown className={`w-5 h-5 text-[#1E90FF] transform transition-transform duration-300 ${activeFaq === idx ? 'rotate-180' : ''}`} />
                  </button>
                  <AnimatePresence>
                     {activeFaq === idx && (
                       <motion.div 
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: "auto", opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         className="px-8 pb-6 text-[#A0A8B8] leading-relaxed relative"
                       >
                          <div className="absolute top-0 left-8 right-8 h-px bg-gradient-to-r from-transparent via-[#1E90FF]/30 to-transparent"></div>
                          <p className="pt-4">{faq.a}</p>
                       </motion.div>
                     )}
                  </AnimatePresence>
               </div>
            ))}
         </div>
      </section>

      {/* SECTION 7: OS TERMINAL FOOTER */}
      <footer className="relative bg-[#0B1020]/80 backdrop-blur-md border-t border-[#1E90FF]/30 px-6 py-12 z-20 font-mono text-sm overflow-hidden text-[#A0A8B8]">
         <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTE5IDE5SDBWMGgxOXYxOXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAyKSIvPjwvc3ZnPg==')] pointer-events-none"></div>
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
            <div className="flex flex-col gap-2">
               <span className="text-white font-bold text-lg uppercase tracking-widest mb-1">GrowthGrid_OS_v1.0</span>
               <span>INITIATING SHUTDOWN SEQUENCE... [ABORTED]</span>
               <span>ALL SYSTEMS OPERATIONAL</span>
            </div>
            
            <div className="flex gap-8">
               <a href="/" className="hover:text-[#1E90FF] transition-colors">/root</a>
               <a href="/services" className="hover:text-[#1E90FF] text-[#1E90FF]">/services</a>
               <a href="/portfolio" className="hover:text-[#1E90FF] transition-colors">/database</a>
               <a href="/contact" className="hover:text-[#1E90FF] transition-colors">/uplink</a>
            </div>

            <div className="flex items-center gap-3">
               <div className="w-3 h-3 rounded-full bg-[#00FF00] animate-pulse shadow-[0_0_10px_#00FF00]"></div>
               <span className="text-[#00FF00]">SYSTEM ONLINE</span>
            </div>
         </div>
      </footer>

    </main>
  );
};


