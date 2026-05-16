import React, { useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, CheckCircle, BarChart, ChevronDown, Activity, Cpu, Network, Database } from 'lucide-react';

export const SystemDetails: React.FC = () => {
    const [searchParams] = useSearchParams();
    const planParam = searchParams.get('plan') || 'creator-edit';
    
    // Dynamic config mapping
    let config = {
        title: "Short-Form Content Engine",
        category: "Cinematic Editing",
        desc: "A high-performance processing environment for short-form content. Engineered to maximize viewer retention and engagement via rigorous algorithmic optimization.",
        features: ["Short Form Reels", "Cinematic Cuts", "Motion Text", "Sound Design", "Color Grading"],
        workflow: ["Strategy", "Script", "Editing", "Sound", "Optimization", "Delivery"],
        tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Audition", "Cinema 4D"]
    };

    switch(planParam) {
        case 'growth-motion':
            config = {
                title: "High-Retention Motion Ecosystem",
                category: "Cinematic Editing",
                desc: "Sophisticated motion architecture designed to retain viewers. We deploy advanced transitions, hook-based pacing, and viral audio synchronization.",
                features: ["Premium Reels", "Advanced Transitions", "Hook-Based Editing", "Viral Audio Sync", "Stock Footage"],
                workflow: ["Strategy", "Script", "Editing", "Sound", "Optimization", "Delivery"],
                tools: ["Premiere Pro", "After Effects", "DaVinci Resolve", "Audition", "Blender"]
            };
            break;
        case 'dominance-visual':
            config = {
                title: "Premium Viral Visual Architecture",
                category: "Cinematic Editing",
                desc: "Our most advanced visual pipeline. Built for industry leaders who require cinematic motion graphics, aggressive retention tactics, and premium brand aesthetics.",
                features: ["Cinematic Motion Graphics", "Advanced Sound Design", "Viral Style Aesthetics", "Custom Overlays", "Premium Branding"],
                workflow: ["Strategy", "Script", "Editing", "Sound", "Optimization", "Delivery"],
                tools: ["After Effects", "Cinema 4D", "Premiere Pro", "Nuke", "Unreal Engine"]
            };
            break;
        case 'starter-ads':
            config = {
                title: "Performance Funnel Initialization",
                category: "Meta Performance",
                desc: "A foundational algorithmic acquisition engine. We set up data-rich tracking, rigorous A/B testing frameworks, and optimized targeting matrices.",
                features: ["FB & IG Ads Setup", "Audience Research", "Pixel Integration", "A/B Testing Basics"],
                workflow: ["Research", "Strategy", "Creation/Setup", "Deployment", "Optimization", "Scaling"],
                tools: ["Meta Ads", "Meta Pixel", "Hotjar", "Google Analytics", "Canva"]
            };
            break;
        case 'growth-ads':
            config = {
                title: "Conversion Scaling Infrastructure",
                category: "Meta Performance",
                desc: "An aggressive conversion-focused ecosystem. Engineered with multi-layered retargeting and dynamic lookalike audience matching to scale profitably.",
                features: ["Conversion Campaigns", "Retargeting Infrastructure", "Creative Strategy", "Lookalike Audiences"],
                workflow: ["Research", "Strategy", "Creation/Setup", "Deployment", "Optimization", "Scaling"],
                tools: ["Meta Ads", "Conversions API", "Data Studio", "Hotjar", "Figma"]
            };
            break;
        case 'dominance-ads':
            config = {
                title: "Advanced Revenue Acceleration System",
                category: "Meta Performance",
                desc: "Total dominance over the Meta ecosystem. We deploy highly advanced multi-stage tracking, daily bid optimization, and ruthless creative iteration.",
                features: ["Multi-Stage Funnels", "Daily Optimization", "Scaling Infrastructure", "API Event Tracking", "Premium Reporting"],
                workflow: ["Research", "Strategy", "Creation/Setup", "Deployment", "Optimization", "Scaling"],
                tools: ["Meta Ads", "Advanced CAPI", "Looker Studio", "Triple Whale", "Motion"]
            };
            break;
        case 'search-launch':
            config = {
                title: "Foundational Search Visibility",
                category: "Search Growth",
                desc: "Capture high-intent traffic with a mathematically structured search architecture. We optimize keyword bids to intercept active buyers efficiently.",
                features: ["Search Ads Setup", "Keyword Research", "Ad Copywriting", "Negative Keyword Mgt"],
                workflow: ["Research", "Strategy", "Creation/Setup", "Deployment", "Optimization", "Scaling"],
                tools: ["Google Ads", "GA4", "Looker Studio", "SEMrush", "Tag Manager"]
            };
            break;
        case 'search-growth':
            config = {
                title: "Aggressive Search Acquisition",
                category: "Search Growth",
                desc: "An advanced algorithmic bidding framework that dominates query volume. Includes aggressive competitor interception and landing page conversion paths.",
                features: ["Search & Display Networks", "Conversion Optimization", "Competitor Research", "Landing Page Audits"],
                workflow: ["Research", "Strategy", "Creation/Setup", "Deployment", "Optimization", "Scaling"],
                tools: ["Google Ads", "GA4", "Optimize", "Ahrefs", "Looker Studio"]
            };
            break;
        case 'search-dominance':
            config = {
                title: "SERP Takeover Infrastructure",
                category: "Search Growth",
                desc: "Complete monopoly of the Search Engine Results Page. Utilizing Performance Max, daily AI bid adjustments, and massive query net structures.",
                features: ["Advanced Search Intents", "Performance Max Scaling", "Daily Bid Optimization", "Premium Reporting Systems"],
                workflow: ["Research", "Strategy", "Creation/Setup", "Deployment", "Optimization", "Scaling"],
                tools: ["Google Ads", "SA360", "BigQuery", "Looker Studio", "Advanced GA4"]
            };
            break;
    }

    const whatsappMessage = encodeURIComponent(`Hello GrowthGrid Digital, I want to enroll in this package: ${config.title}.`);
    const whatsappUrl = `https://wa.me/919371498275?text=${whatsappMessage}`;

    const faqs = [
        { q: "How long before we see results?", a: `Systems undergo an initial calibration phase of 2-4 weeks, followed by algorithmic stabilization. Peak performance scaling typically begins at month 2.` },
        { q: "Is optimization included in this system?", a: "Yes. Our architecture requires constant iteration. We continuously adjust variables, test new creatives, and refine targeting algorithms to ensure maximum output." },
        { q: "Do you provide analytical reports?", a: "Absolutely. You will receive access to transparent, real-time data dashboards displaying key performance indicators (KPIs) and systemic growth metrics." },
        { q: "Is custom strategy included?", a: "Every deployment includes a rigorous initial strategy blueprint tailored specifically to your ecosystem's variables." },
        { q: "Can we scale to a higher plan later?", a: "Yes. The system is inherently modular. We can inject more budget or higher-tier deliverables seamlessly without disrupting base operations." }
    ];

    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <div className="bg-[#050505] text-white min-h-screen font-sans selection:bg-[#00D9FF]/30 overflow-x-hidden pt-20">
            {/* Cinematic Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#0A0A0F]"></div>
                <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#1E90FF]/5 blur-[200px] rounded-full"></div>
            </div>

            {/* SECTION 1: FUTURISTIC COMMAND CENTER (HERO) */}
            <section className="min-h-[90vh] flex flex-col justify-center relative z-20 px-6 md:px-20 pt-10 pb-20 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
                    {/* Left Side (Content) */}
                    <motion.div 
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/30 text-[#00D9FF] text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(0,217,255,0.2)]">
                            {config.category}
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6 text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] leading-[0.9]">
                            {config.title.split(' ').map((word, i) => (
                                <span key={i} className={i === 0 ? "text-[#00D9FF]" : ""}>{word} <br className="hidden md:block"/></span>
                            ))}
                        </h1>
                        <p className="text-lg md:text-xl text-[#A0A8B8] max-w-2xl mb-10 leading-relaxed">
                            {config.desc}
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4">
                            <a 
                                href={whatsappUrl} 
                                target="_blank" rel="noopener noreferrer" 
                                className="px-8 py-4 bg-gradient-to-r from-[#00D9FF] to-[#1E90FF] text-black font-black uppercase tracking-widest rounded-lg hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] hover:scale-105 transition-all flex items-center justify-center gap-3 relative overflow-hidden group"
                            >
                                <div className="absolute inset-0 bg-white/20 w-0 group-hover:w-full transition-all duration-500 ease-out"></div>
                                <span className="relative z-10">Enroll Package</span>
                                <ArrowRight className="w-5 h-5 relative z-10"/>
                            </a>
                            <Link 
                                to="/contact" 
                                className="px-8 py-4 bg-black/40 backdrop-blur-md border border-white/20 text-white font-bold uppercase tracking-widest rounded-lg hover:bg-white/10 hover:border-[#1E90FF]/50 transition-all flex items-center justify-center"
                            >
                                Book Strategy Call
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Side (SaaS UI Mockups) */}
                    <motion.div 
                        className="relative perspective-[1000px] hidden lg:block h-[600px] w-full"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <motion.div 
                            animate={{ y: [-15, 15, -15], rotateY: [-2, 2, -2], rotateX: [2, -2, 2] }}
                            transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg"
                        >
                            {/* Futuristic Dashboard Base */}
                            <div className="w-full aspect-[16/10] bg-[#0A0A0F]/90 backdrop-blur-3xl border border-white/10 rounded-2xl shadow-[0_0_100px_rgba(30,144,255,0.15)] flex flex-col overflow-hidden relative group">
                                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTM5IDM5SDBWMGgzOXYzOXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIvPjwvc3ZnPg==')] pointer-events-none group-hover:scale-110 transition-transform duration-1000"></div>
                                
                                <div className="h-10 border-b border-white/10 bg-black/50 flex items-center justify-between px-4 z-10 backdrop-blur-md">
                                    <div className="flex gap-2">
                                        <div className="w-2.5 h-2.5 rounded-full bg-red-500/50"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/50"></div>
                                        <div className="w-2.5 h-2.5 rounded-full bg-green-500/50"></div>
                                    </div>
                                    <div className="text-[10px] font-mono text-white/50 tracking-widest">{config.category.toUpperCase()}_SYS</div>
                                </div>

                                <div className="flex-1 p-5 flex gap-4 relative z-10">
                                    {/* Sidebar */}
                                    <div className="w-16 border border-white/5 rounded-xl bg-white/5 flex flex-col items-center py-4 gap-4">
                                        <div className="w-8 h-8 rounded-lg bg-[#1E90FF]/20 border border-[#1E90FF]/30 flex items-center justify-center"><Network className="w-4 h-4 text-[#1E90FF]"/></div>
                                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"><Database className="w-4 h-4 text-white/40"/></div>
                                        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center"><Activity className="w-4 h-4 text-white/40"/></div>
                                    </div>
                                    
                                    {/* Main Content Area */}
                                    <div className="flex-1 flex flex-col gap-4">
                                        <div className="flex gap-4">
                                            <div className="flex-1 h-20 bg-gradient-to-br from-[#00D9FF]/10 to-transparent border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                                                <div className="text-[10px] text-white/40 font-mono">SYS_STATUS</div>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse"></div>
                                                    <div className="text-sm font-bold text-[#00D9FF]">OPTIMAL</div>
                                                </div>
                                            </div>
                                            <div className="flex-1 h-20 bg-gradient-to-br from-white/5 to-transparent border border-white/5 rounded-xl p-3 flex flex-col justify-between">
                                                <div className="text-[10px] text-white/40 font-mono">THROUGHPUT</div>
                                                <div className="text-lg font-bold text-white">98.4%</div>
                                            </div>
                                        </div>
                                        <div className="flex-1 border border-white/5 rounded-xl bg-black/40 overflow-hidden relative">
                                            {/* Abstract Graph */}
                                            <div className="absolute inset-0 bg-[#1E90FF]/5"></div>
                                            <svg className="absolute bottom-0 w-full h-[80%]" preserveAspectRatio="none" viewBox="0 0 100 100">
                                                <path d="M0,100 C10,90 20,40 30,60 C40,80 50,20 60,30 C70,40 80,10 100,20 L100,100 Z" fill="none" stroke="rgba(0, 217, 255, 0.4)" strokeWidth="1" />
                                                <path d="M0,100 C10,90 20,40 30,60 C40,80 50,20 60,30 C70,40 80,10 100,20 L100,100 Z" fill="url(#grad)" />
                                                <defs>
                                                    <linearGradient id="grad" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="0%" stopColor="rgba(0, 217, 255, 0.2)" />
                                                        <stop offset="100%" stopColor="transparent" />
                                                    </linearGradient>
                                                </defs>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating Holographic Ring */}
                            <motion.div 
                                className="absolute -inset-10 border-2 border-dashed border-[#00D9FF]/20 rounded-full z-0"
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 40, ease: "linear" }}
                            />
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* SECTION 2: SYSTEM OVERVIEW */}
            <section className="relative z-10 max-w-5xl mx-auto py-24 px-6 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-8">
                    <Cpu className="w-4 h-4 text-[#1E90FF]" />
                    <span className="text-xs font-mono text-white/50 tracking-widest uppercase">Methodology Architectonics</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tight uppercase">Algorithmic <br/><span className="text-[#00D9FF]">System Integration.</span></h2>
                <p className="text-xl md:text-2xl text-[#A0A8B8] leading-relaxed max-w-4xl mx-auto">
                    A deeply technical approach to digital growth. We engineer systems that capture attention, optimize conversion pathways, and scale aggressively using algorithmic behavioral analysis.
                </p>
            </section>

            {/* SECTION 3: WHAT'S INCLUDED (SYSTEM ARCHITECTURE) */}
            <section className="relative z-10 px-6 md:px-20 py-20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-black uppercase tracking-wider mb-12 border-b border-white/10 pb-6">System Deliverables & Constraints</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {config.features.map((feature, i) => (
                            <div key={i} className="group bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-2xl hover:bg-[#1E90FF]/5 hover:border-[#1E90FF]/30 transition-all duration-500 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#00D9FF]/0 to-[#00D9FF]/0 group-hover:from-[#00D9FF]/10 group-hover:to-transparent transition-all duration-700"></div>
                                <div className="w-10 h-10 rounded-lg bg-black/50 border border-white/10 flex items-center justify-center mb-6 relative z-10 group-hover:scale-110 group-hover:border-[#00D9FF]/50 transition-all">
                                    <CheckCircle className="w-5 h-5 text-[#00D9FF] group-hover:shadow-[0_0_15px_rgba(0,217,255,0.5)]" />
                                </div>
                                <h3 className="text-lg font-bold mb-2 relative z-10 tracking-wide">{feature}</h3>
                                <p className="text-[#A0A8B8] text-sm leading-relaxed relative z-10">Optimized node structured for high-performance extraction and deployment within the {config.category} ecosystem.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 4: EXECUTION WORKFLOW */}
            <section className="relative z-10 py-24 bg-[#0A0A0F] border-y border-white/5">
                <div className="max-w-5xl mx-auto px-6 relative">
                    <h2 className="text-4xl md:text-5xl font-black mb-20 text-center uppercase tracking-tight">System Workflow Matrix</h2>
                    
                    <div className="relative">
                        {/* Glow Line */}
                        <div className="absolute left-[23px] md:left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2">
                            <motion.div 
                                className="absolute top-0 left-1/2 -translate-x-1/2 w-[3px] bg-[#1E90FF] shadow-[0_0_15px_rgba(30,144,255,1)] rounded-full"
                                animate={{ top: ["-10%", "100%"] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                                style={{ height: "15%" }}
                            />
                        </div>

                        <div className="flex flex-col gap-16">
                            {config.workflow.map((phase, i) => (
                                <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className={`w-full md:w-1/2 flex ${i % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} pl-16 md:pl-0 relative`}>
                                         <div className="bg-transparent border-l-2 md:border-l-0 md:border-b-2 border-white/20 p-6 md:max-w-sm w-full relative group hover:border-[#00D9FF] transition-colors">
                                             <div className="text-xl font-mono text-[#1E90FF] mb-2 tracking-widest">{String(i + 1).padStart(2, '0')} //</div>
                                             <h3 className="text-2xl font-bold mb-2 text-white uppercase">{phase}</h3>
                                             <p className="text-[#A0A8B8]">Phase execution initiating structural generation and optimization parameters.</p>
                                         </div>
                                         {/* Node */}
                                         <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-none rotate-45 bg-[#00D9FF] shadow-[0_0_20px_rgba(0,217,255,0.8)] z-10 left-[15px] md:left-auto ${i % 2 === 0 ? 'md:-left-[8px]' : 'md:-right-[8px]'}`}></div>
                                    </div>
                                    <div className="hidden md:block w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 5: ANALYTICS & ECOSYSTEM VISUALS */}
            <section className="relative z-10 py-32 bg-[#020202] border-b border-white/5 overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMzAiIGN5PSIzMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIvPjwvc3ZnPg==')] pointer-events-none opacity-50"></div>
                
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative z-10">
                        <div className="bg-[#0B1020] border border-[#1E90FF]/20 rounded-2xl p-8 shadow-[0_0_50px_rgba(30,144,255,0.1)] backdrop-blur-xl">
                            <div className="flex justify-between items-center mb-8">
                                <div className="text-sm font-mono text-white/50 tracking-widest">REAL-TIME_ROAS</div>
                                <Activity className="w-5 h-5 text-[#00D9FF]" />
                            </div>
                            <div className="flex gap-4 mb-8">
                                <div className="flex-1 bg-black/50 border border-white/5 rounded-xl p-4">
                                    <div className="text-[#A0A8B8] text-xs mb-1">CONVERSION_%</div>
                                    <div className="text-3xl font-black text-white">+18.4%</div>
                                </div>
                                <div className="flex-1 bg-black/50 border border-white/5 rounded-xl p-4">
                                    <div className="text-[#A0A8B8] text-xs mb-1">CPA (avg)</div>
                                    <div className="text-3xl font-black text-[#00D9FF]">-24.1%</div>
                                </div>
                            </div>
                            <div className="w-full h-[150px] relative mt-4">
                                <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none" viewBox="0 0 100 100">
                                    <path d="M0,90 Q 25,20 50,50 T 100,10" fill="none" stroke="rgba(30, 144, 255, 0.8)" strokeWidth="2" />
                                    <path d="M0,90 Q 25,20 50,50 T 100,10 L 100,100 L 0,100 Z" fill="rgba(30, 144, 255, 0.1)" />
                                </svg>
                                {/* Pointers */}
                                <div className="absolute top-[30%] left-[25%] w-3 h-3 bg-white rounded-full shadow-[0_0_10px_white]"></div>
                                <div className="absolute top-[10%] right-[0%] w-3 h-3 bg-[#00D9FF] rounded-full shadow-[0_0_20px_#00D9FF]"></div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="relative z-10 pl-0 lg:pl-12 text-center lg:text-left">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 uppercase tracking-tight">Holographic <br/><span className="text-[#1E90FF]">Data Mapping</span></h2>
                        <p className="text-[#A0A8B8] text-lg leading-relaxed mb-8">
                            Transparent access to raw systemic outputs. Analyze acquisition costs, interaction frequencies, and conversion likelihood through highly visual data processing interfaces.
                        </p>
                        <div className="inline-flex items-center gap-3 font-mono text-sm text-[#00D9FF]">
                            <div className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse"></div>
                            SYSTEMS ACTIVE AND LOGGING
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 6: TECHNOLOGY & TOOLS */}
            <section className="relative z-10 py-16 bg-black border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 overflow-hidden flex items-center justify-center">
                    <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-60 hover:opacity-100 transition-opacity duration-500">
                        {config.tools.map((tool, i) => (
                            <div key={i} className="text-lg md:text-xl font-black uppercase tracking-widest text-[#505868] hover:text-white transition-colors duration-300">
                                {tool}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 7: BENEFITS & RESULTS */}
            <section className="relative z-10 py-24 px-6 md:px-20 bg-[#050505]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
                    <div className="flex flex-col justify-center">
                        <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white/10 to-white/5 mb-4">01</div>
                        <h3 className="text-3xl font-black uppercase text-white mb-4 tracking-tight">High-Intent <br/><span className="text-[#00D9FF]">Acquisition</span></h3>
                        <p className="text-[#A0A8B8] leading-relaxed">Algorithmic structuring ensures we intercept users demonstrating active commercial intent, drastically lowering junk lead volume.</p>
                    </div>
                    <div className="flex flex-col justify-center">
                        <div className="text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#1E90FF]/20 to-transparent mb-4">02</div>
                        <h3 className="text-3xl font-black uppercase text-white mb-4 tracking-tight">Lowered Friction <br/><span className="text-[#1E90FF]">Pathways</span></h3>
                        <p className="text-[#A0A8B8] leading-relaxed">Streamlined conversion funnels designed using heat-mapping constraints block friction points to maximize total yield.</p>
                    </div>
                </div>
            </section>

            {/* SECTION 8: SYSTEM QUESTIONS (FAQ) */}
            <section className="relative z-10 max-w-4xl mx-auto py-24 px-6 border-t border-white/5">
                <h2 className="text-4xl font-black text-center mb-16 uppercase">Deployment Protocols (FAQ)</h2>
                <div className="flex flex-col gap-4">
                    {faqs.map((faq, i) => (
                        <div 
                            key={i} 
                            className={`bg-white/5 border border-white/10 rounded-none transition-all duration-300 ${openFaq === i ? 'border-l-4 border-[#00D9FF] bg-white/10 shadow-[0_0_30px_rgba(0,217,255,0.05)]' : 'hover:bg-white/10 hover:border-l-4 border-l-transparent text-white/70 hover:text-white'}`}
                        >
                            <button 
                                className="w-full text-left px-8 py-6 flex justify-between items-center"
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            >
                                <span className="font-bold text-lg tracking-wide">{faq.q}</span>
                                <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openFaq === i ? 'rotate-180 text-[#00D9FF]' : ''}`} />
                            </button>
                            <div 
                                className={`px-8 overflow-hidden transition-all duration-300`}
                                style={{ maxHeight: openFaq === i ? '200px' : '0', opacity: openFaq === i ? 1 : 0, paddingBottom: openFaq === i ? '1.5rem' : '0' }}
                            >
                                <p className="text-[#A0A8B8] leading-relaxed font-mono text-sm">{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 9: MASSIVE FINAL CTA */}
            <section className="min-h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden py-32 border-t border-[#1E90FF]/20 bg-[#020202]">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTE5IDE5SDBWMGgxOXYxOXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgzMCwxNDQsMjU1LDAuMDMpIi8+PC9zdmc+')] opacity-60"></div>
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#1E90FF]/10 blur-[150px] pointer-events-none -z-10"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-[#00D9FF]/50 to-transparent shadow-[0_0_20px_rgba(0,217,255,0.5)]"></div>
                
                <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase relative z-10 leading-[1.1]">
                    Ready To Accelerate <br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#1E90FF]">Your Growth?</span>
                </h2>
                
                <div className="flex flex-col sm:flex-row gap-6 mt-6 relative z-10">
                    <a 
                        href={whatsappUrl} 
                        target="_blank" rel="noopener noreferrer"
                        className="px-10 py-5 bg-gradient-to-r from-[#00D9FF] to-[#1E90FF] text-black font-black uppercase tracking-widest rounded-sm hover:shadow-[0_0_40px_rgba(0,217,255,0.4)] hover:-translate-y-1 transition-all flex items-center justify-center gap-3 relative before:absolute before:inset-0 before:bg-white/0 hover:before:bg-white/20 before:transition-all"
                    >
                        <span className="relative z-10">Enroll Package</span>
                        <ArrowRight className="w-6 h-6 relative z-10" />
                    </a>
                    <Link 
                        to="/contact" 
                        className="px-10 py-5 bg-transparent border border-white/20 text-white font-bold uppercase tracking-widest rounded-sm hover:bg-white/5 hover:border-[#1E90FF]/50 transition-all flex items-center justify-center"
                    >
                        Book Strategy Call
                    </Link>
                </div>
            </section>
        </div>
    );
};
