import React, { useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight, Smartphone, Zap, Search, Layout, Server, ChevronDown, Monitor } from 'lucide-react';

export const WebsiteSystems: React.FC = () => {
    const [searchParams] = useSearchParams();
    const planParam = searchParams.get('plan') || 'launch';
    const categoryParam = searchParams.get('category') || 'website';
    
    // Default config (Website)
    let config = {
        title: "Launch Website System",
        price: "₹2,999",
        desc: "A premium scalable website ecosystem engineered for growing businesses that need stronger branding, better user experience, and conversion-focused digital presence.",
        pillTag: "Premium Business Ecosystem",
        pills: ['Premium UI/UX', 'SEO Optimized', 'Mobile Responsive', 'Fast Performance']
    };

    if (categoryParam === 'website') {
        if (planParam === 'growth') {
            config = {
                title: "Growth Website System",
                price: "₹6,999",
                desc: "A premium scalable website ecosystem engineered for growing businesses that need stronger branding, better user experience, and conversion-focused digital presence.",
                pillTag: "Premium Business Ecosystem",
                pills: ['Premium UI/UX', 'SEO Optimized', 'Mobile Responsive', 'Fast Performance']
            };
        } else if (planParam === 'dominance') {
            config = {
                title: "Dominance Website System",
                price: "₹12,999",
                desc: "A premium scalable website ecosystem engineered for growing businesses that need stronger branding, better user experience, and conversion-focused digital presence.",
                pillTag: "Total Market Control",
                pills: ['Custom Animations', 'Lead Generation Engine', 'CMS Integrated', 'Highly Scalable']
            };
        }
    } else if (categoryParam === 'social') {
        config = {
            title: planParam === 'launch' ? "Launch Growth System" : planParam === 'growth' ? "Growth Engine System" : "Dominance Media System",
            price: planParam === 'launch' ? "₹7,999 / mo" : planParam === 'growth' ? "₹9,999 / mo" : "₹14,999 / mo",
            desc: "Command the social algorithm with a ruthless content strategy. We transform your social presence into an aggressive attention-hooking machine.",
            pillTag: "Viral Social Framework",
            pills: ['Cinematic Reels', 'Hashtag Strategy', 'High Retention', 'Community Growth']
        };
    } else if (categoryParam === 'editing') {
         config = {
            title: planParam === 'creator' ? "Creator Edit System" : planParam === 'growth' ? "Growth Motion System" : "Dominance Visual System",
            price: planParam === 'creator' ? "₹2,999 / mo" : planParam === 'growth' ? "₹5,999 / mo" : "₹9,999 / mo",
            desc: "Scroll-stopping edit architecture. We apply dynamic motion graphics, viral retention hooks, and pristine sound design to scale your viewership.",
            pillTag: "Cinematic Editing",
            pills: ['Motion Text', 'Color Grading', 'Viral Hooks', 'Advanced Audio']
        };
    } else if (categoryParam === 'meta') {
         config = {
            title: planParam === 'starter' ? "Starter Ads System" : planParam === 'growth' ? "Growth Ads Engine" : "Dominance Ads System",
            price: planParam === 'starter' ? "₹4,999 / mo" : planParam === 'growth' ? "₹9,999 / mo" : "₹19,999 / mo",
            desc: "Precision-engineered Meta advertising funnel. Stop burning money and start deploying algorithmic ad sequences that capture intent and print leads.",
            pillTag: "Lead Generating Funnel",
            pills: ['Retargeting Ads', 'Lookalike Audiences', 'A/B Testing', 'Pixel Integration']
        };
    } else if (categoryParam === 'search') {
         config = {
            title: planParam === 'launch' ? "Search Launch System" : planParam === 'growth' ? "Search Growth Engine" : "Search Dominance System",
            price: planParam === 'launch' ? "₹4,999 / mo" : planParam === 'growth' ? "₹9,999 / mo" : "₹19,999 / mo",
            desc: "Dominate Google search results and completely absorb your competitors' market share via aggressive high-conversion keyword bidding algorithms.",
            pillTag: "Search Dominance Strategy",
            pills: ['Conversion Optimized', 'Keyword Research', 'Daily Bid Opt.', 'Performance Max']
        };
    }

    const whatsappMessage = encodeURIComponent(`Hello GrowthGrid Digital, I want to enroll in the ${config.title}.`);
    const whatsappUrl = `https://wa.me/919371498275?text=${whatsappMessage}`;

    const faqs = [
        { q: "How long does development take?", a: "Depending on the package, initial delivery typically ranges from 1 to 4 weeks. Timeline is dependent upon receiving all necessary assets and feedback properly." },
        { q: "Will it be mobile responsive?", a: "Absolutely. 100% of our systems are engineered first for mobile to ensure a flawless experience across all devices." },
        { q: "Is SEO included?", a: "Yes. All plans include structural SEO. We build clean semantic code, set up appropriate meta tags, and ensure high performance—all critical ranking factors." },
        { q: "Can I upgrade later?", a: "Of course. Our ecosystems are modular and scalable. You can start with Launch and seamlessly upgrade to Growth or Dominance when your business demands more power." },
        { q: "Do you provide support?", a: "Yes. We offer maintenance and support packages, and standard post-launch support to ensure a smooth transition." }
    ];

    const [openFaq, setOpenFaq] = React.useState<number | null>(null);

    return (
        <div className="bg-[#050505] text-white min-h-screen font-sans selection:bg-[#007BFF]/30 overflow-x-hidden pt-20">
            {/* Cinematic Particles & Fog background layer */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#0B1020]"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#007BFF]/10 blur-[150px] rounded-full"></div>
            </div>

            {/* SECTION 1: CINEMATIC HERO (DYNAMIC) */}
            <section className="min-h-[90vh] flex flex-col items-center justify-center relative z-20 px-6 md:px-20 pt-10 pb-20 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl mx-auto">
                    {/* Left Side */}
                    <motion.div 
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block px-4 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-bold uppercase tracking-widest mb-6 border border-[#00D9FF]/20">{config.pillTag}</span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] leading-[0.9]">
                            {config.title.split(' ').map((word, i) => (
                                <span key={i} className={i === 0 ? "text-[#00D9FF]" : ""}>{word} <br className="hidden md:block"/></span>
                            ))}
                        </h1>
                        <div className="text-4xl font-black mb-6 text-white tracking-tight">
                            {config.price} <span className="text-xl font-normal text-[#A0A8B8]">/ {categoryParam === 'website' ? 'One-Time Deployment' : 'Monthly Retainer'}</span>
                        </div>
                        <p className="text-lg md:text-xl text-[#A0A8B8] max-w-2xl mb-8 leading-relaxed">
                            {config.desc}
                        </p>
                        
                        <div className="flex flex-wrap gap-3 mb-10">
                            {config.pills.map((pill, i) => (
                                <div key={i} className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium text-white/80">
                                    {pill}
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-[#00D9FF] text-black font-bold uppercase tracking-wider rounded-lg hover:shadow-[0_0_30px_rgba(0,217,255,0.5)] hover:scale-105 transition-all flex items-center justify-center gap-2">
                                ENROLL PACKAGE <ArrowRight className="w-5 h-5"/>
                            </a>
                            <Link to="/contact" className="px-8 py-4 bg-transparent border border-white/20 text-white font-bold uppercase tracking-wider rounded-lg hover:bg-white/5 hover:border-white/40 transition-all flex items-center justify-center gap-2">
                                Book Strategy Call
                            </Link>
                        </div>
                    </motion.div>

                    {/* Right Side */}
                    <motion.div 
                        className="relative perspective-[1000px] hidden lg:block h-[600px]"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.2 }}
                    >
                        <motion.div 
                            animate={{ y: [0, -20, 0], rotateY: [0, 5, 0], rotateX: [0, 5, 0] }}
                            transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
                            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg"
                        >
                             {/* Abstract 3D Mockup Representation */}
                             <div className="w-full aspect-[16/10] bg-[#0B1020]/80 backdrop-blur-3xl border border-white/20 rounded-2xl shadow-[0_0_50px_rgba(0,123,255,0.2)] flex flex-col overflow-hidden relative z-10 group">
                                <div className="h-6 border-b border-white/10 bg-white/5 flex items-center px-4 gap-2">
                                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                                </div>
                                <div className="flex-1 p-4 flex flex-col gap-4">
                                     <div className="w-1/2 h-6 bg-white/10 rounded-md"></div>
                                     <div className="w-full h-32 bg-[#007BFF]/10 rounded-xl relative overflow-hidden group-hover:bg-[#007BFF]/20 transition-colors duration-700">
                                         <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent,rgba(255,255,255,0.1),transparent)] -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                     </div>
                                     <div className="flex gap-4">
                                        <div className="w-1/3 h-20 bg-white/5 rounded-lg"></div>
                                        <div className="w-1/3 h-20 bg-white/5 rounded-lg"></div>
                                        <div className="w-1/3 h-20 bg-white/5 rounded-lg"></div>
                                     </div>
                                </div>
                             </div>

                             {/* Overlapping Mobile Preview */}
                             <motion.div 
                                className="absolute -bottom-10 -left-10 w-[140px] h-[280px] bg-[#020202] border border-white/20 rounded-[2rem] shadow-2xl flex flex-col p-2 z-20 overflow-hidden"
                                animate={{ y: [0, 10, 0] }}
                                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: 1 }}
                             >
                                 <div className="flex-1 border border-white/10 rounded-[1.5rem] bg-[#0B1020] p-3 flex flex-col gap-2">
                                    <div className="w-full h-20 bg-[#00D9FF]/20 rounded-xl"></div>
                                    <div className="w-3/4 h-3 bg-white/20 rounded-full mt-2"></div>
                                    <div className="w-1/2 h-3 bg-white/10 rounded-full"></div>
                                 </div>
                             </motion.div>

                             {/* Holographic UI Overlays */}
                             <div className="absolute top-10 -right-12 px-4 py-3 bg-[#020202]/80 backdrop-blur-md border border-[#00D9FF]/30 rounded-xl shadow-[0_0_20px_rgba(0,217,255,0.2)] z-30">
                                 <div className="flex items-center gap-3">
                                     <div className="w-2 h-2 rounded-full bg-[#00D9FF] animate-pulse"></div>
                                     <span className="text-sm font-mono text-[#00D9FF]">SYSTEM_ONLINE</span>
                                 </div>
                             </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* SECTION 2: SYSTEM OVERVIEW */}
            <section className="relative z-10 max-w-5xl mx-auto py-24 px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 uppercase tracking-tight">Built For Modern <br/><span className="text-[#007BFF]">Business Growth.</span></h2>
                <p className="text-xl md:text-2xl text-[#A0A8B8] leading-relaxed max-w-4xl mx-auto">
                    Engineered for businesses demanding premium branding, responsive architecture, superior lead generation, structural SEO, and a relentlessly scalable online presence.
                </p>
            </section>

            {/* SECTION 3: INTERACTIVE FEATURE MODULES */}
            <section className="relative z-10 px-6 md:px-20 py-24">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        { icon: Layout, title: "Premium UI/UX", desc: "Pixel-perfect visual design engineered for engagement and trust." },
                        { icon: Search, title: "SEO Optimization", desc: "Built with structural integrity to rank on search engines." },
                        { icon: Smartphone, title: "Mobile Responsive", desc: "Flawless experience across all devices and screen sizes." },
                        { icon: Zap, title: "Speed Optimization", desc: "Lightning-fast load times for higher conversion rates." },
                        { icon: CheckCircle, title: "Lead Generation", desc: "Strategic contact forms and WhatsApp integrations." },
                        { icon: Server, title: "Scalable Architecture", desc: "Clean codebase ready to grow alongside your business." }
                    ].map((feature, i) => (
                        <div key={i} className="group bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:border-[#007BFF]/50 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(0,123,255,0.1)] transition-all duration-500 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-b from-[#007BFF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                            <feature.icon className="w-10 h-10 text-[#00D9FF] mb-6 relative z-10 group-hover:scale-110 transition-transform" />
                            <h3 className="text-xl font-bold mb-3 relative z-10">{feature.title}</h3>
                            <p className="text-[#A0A8B8] leading-relaxed relative z-10">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 4: LIVE VISUAL SHOWCASE */}
            <section className="relative z-10 py-32 bg-[#020202] border-y border-white/5 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Engineered <span className="text-white/20">Aesthetics</span></h2>
                </div>
                
                {/* Cinematic Slider Abstracted Container */}
                <div className="w-full flex gap-8 px-6 overflow-x-hidden relative h-[400px] md:h-[500px]">
                    <motion.div 
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
                        className="flex gap-8 whitespace-nowrap min-w-max h-full"
                    >
                        {['/healthcare-preview.png', '/coaching-preview.png', '/art-carnival-preview.png', '/dmit-preview.png', '/nkdecor-preview.png', '/healthcare-preview.png', '/coaching-preview.png', '/art-carnival-preview.png', '/dmit-preview.png', '/nkdecor-preview.png'].map((item, i) => (
                            <div key={i} className="w-[300px] md:w-[600px] h-full bg-[#0B1020] rounded-2xl border border-white/10 flex flex-col overflow-hidden group relative">
                                <div className="absolute top-0 left-0 right-0 h-8 border-b border-white/10 bg-black/40 flex items-center px-4 gap-2 shrink-0 z-20 backdrop-blur-md">
                                    <div className="w-2 h-2 rounded-full bg-red-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-yellow-500/50"></div>
                                    <div className="w-2 h-2 rounded-full bg-green-500/50"></div>
                                </div>
                                <div className="flex-1 w-full h-full relative overflow-hidden bg-white">
                                    <img src={item} alt={`Preview ${i}`} loading="lazy" className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-all duration-700 group-hover:scale-105" />
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* SECTION 5: WHAT'S INCLUDED (DELIVERABLES) */}
            <section className="relative z-10 py-24 px-6 md:px-20 border-t border-white/5">
                <div className="max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-black mb-16 text-center uppercase">System Deliverables</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                        {[
                            "Fully Responsive Website", "Modern UI Design", "Speed Optimization", 
                            "SEO Ready Structure", "Contact Form System", "WhatsApp Integration", 
                            "Google Maps Binding", "Social Media Links", "Premium Animations",
                            "SSL Certificate Setup", "Cross-Browser Testing", "Basic CMS Configuration"
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors">
                                <div className="w-8 h-8 rounded-full bg-[#00D9FF]/10 flex items-center justify-center shrink-0 border border-[#00D9FF]/30">
                                    <CheckCircle className="w-4 h-4 text-[#00D9FF] shadow-[0_0_10px_rgba(0,217,255,0.5)]" />
                                </div>
                                <span className="font-medium text-lg text-white/90">{item}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 6: SYSTEM DEPLOYMENT PROCESS */}
            <section className="relative z-10 py-24 bg-[#0A0A0F] border-y border-[#007BFF]/10 overflow-hidden">
                <div className="max-w-5xl mx-auto px-6 relative">
                    <h2 className="text-4xl md:text-5xl font-black mb-20 text-center uppercase">Deployment Pipeline</h2>
                    
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2">
                            <motion.div 
                                className="absolute top-0 left-0 right-0 w-full bg-gradient-to-b from-[#00D9FF] to-transparent"
                                animate={{ top: ["-10%", "100%"] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                                style={{ height: "20%" }}
                            />
                        </div>

                        <div className="flex flex-col gap-12">
                            {[
                                { step: "01", title: "Discovery", desc: "Understanding your brand, audience, and core objectives." },
                                { step: "02", title: "Strategy", desc: "Architecting the sitemap, user flow, and content structure." },
                                { step: "03", title: "UI Design", desc: "Crafting the visual language, typography, and aesthetic." },
                                { step: "04", title: "Development", desc: "Building clean, semantic, and performant code." },
                                { step: "05", title: "Optimization", desc: "Testing speed, SEO, and responsiveness across devices." },
                                { step: "06", title: "Launch", desc: "Deploying your system to the world." }
                            ].map((phase, i) => (
                                <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className={`w-full md:w-1/2 flex ${i % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} pl-16 md:pl-0 relative`}>
                                         <div className="bg-[#050505] border border-white/10 p-6 rounded-2xl md:max-w-md w-full relative group hover:border-[#007BFF]/50 transition-colors">
                                             <div className="text-4xl font-black text-white/5 absolute -top-4 -right-2 tracking-tighter">{phase.step}</div>
                                             <h3 className="text-xl font-bold mb-2 text-[#00D9FF]">{phase.title}</h3>
                                             <p className="text-[#A0A8B8]">{phase.desc}</p>
                                         </div>
                                         {/* Node */}
                                         <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0A0A0F] border-2 border-[#00D9FF] shadow-[0_0_15px_rgba(0,217,255,0.8)] z-10 left-[19px] md:left-auto ${i % 2 === 0 ? 'md:-left-[8px]' : 'md:-right-[8px]'}`}></div>
                                    </div>
                                    <div className="hidden md:block w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 7: TECHNOLOGY STACK */}
            <section className="relative z-10 py-24 px-6 text-center">
                <h2 className="text-3xl font-black uppercase mb-12 text-white/40 tracking-wider">Powered By High-End Tech</h2>
                <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                    {["React", "Next.js", "Tailwind CSS", "GSAP", "TypeScript", "Node.js", "Framer Motion"].map((tech, i) => (
                        <div key={i} className="px-6 py-3 bg-white/5 border border-white/10 rounded-full font-mono text-sm tracking-widest text-[#00D9FF]/70 hover:text-[#00D9FF] hover:border-[#00D9FF]/50 hover:bg-[#00D9FF]/5 transition-all cursor-default shadow-[0_0_15px_rgba(0,217,255,0)] hover:shadow-[0_0_15px_rgba(0,217,255,0.2)]">
                            {tech}
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 8: IDEAL FOR & PERFORMANCE RESULTS */}
            <section className="relative z-10 py-32 px-6 md:px-20 bg-[#050505]">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase mb-10">Optimized For <br/><span className="text-[#007BFF]">Industry Leaders</span></h2>
                        <div className="flex flex-wrap gap-4">
                            {["Startups", "Clinics", "Lawyers", "Consultants", "Agencies", "E-Commerce", "SaaS", "Real Estate"].map((item, i) => (
                                <div key={i} className="px-5 py-2 bg-[#020202] border border-white/10 rounded-lg text-white/80 hover:bg-white/10 transition-colors">
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-8 items-center bg-[#0B1020] p-8 rounded-3xl border border-white/10 relative overflow-hidden">
                        <div className="absolute right-0 top-0 w-64 h-64 bg-[#00D9FF]/10 blur-[100px] rounded-full"></div>
                        <div className="relative z-10">
                            <div className="text-5xl md:text-6xl font-black text-[#00D9FF] mb-2">+60%</div>
                            <div className="text-[#A0A8B8] font-medium tracking-wide">Faster Experience</div>
                        </div>
                        <div className="relative z-10">
                            <div className="text-5xl md:text-6xl font-black text-white mb-2">100%</div>
                            <div className="text-[#A0A8B8] font-medium tracking-wide">Mobile Optimized</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 9: SYSTEM QUESTIONS (FAQ) */}
            <section className="relative z-10 max-w-4xl mx-auto py-24 px-6 border-t border-white/5">
                <h2 className="text-4xl font-black text-center mb-16 uppercase">System Intelligence (FAQ)</h2>
                <div className="flex flex-col gap-4">
                    {faqs.map((faq, i) => (
                        <div 
                            key={i} 
                            className={`border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === i ? 'bg-white/5 border-white/30 shadow-[0_0_20px_rgba(255,255,255,0.05)]' : 'bg-transparent hover:bg-white/5'}`}
                        >
                            <button 
                                className="w-full text-left px-6 py-5 flex justify-between items-center"
                                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                            >
                                <span className="font-bold text-lg">{faq.q}</span>
                                <ChevronDown className={`w-5 h-5 text-white/50 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                            </button>
                            <div 
                                className={`px-6 overflow-hidden transition-all duration-300`}
                                style={{ maxHeight: openFaq === i ? '200px' : '0', opacity: openFaq === i ? 1 : 0, paddingBottom: openFaq === i ? '1.25rem' : '0' }}
                            >
                                <p className="text-[#A0A8B8] leading-relaxed">{faq.a}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 10: MASSIVE FINAL CTA */}
            <section className="min-h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden py-32 border-t border-[#00D9FF]/20 bg-[#020202]">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTM5IDM5SDBWMGgzOXYzOXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDIxNywyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00D9FF]/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
                
                <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase relative z-10 leading-[1.1]">
                    Ready To Deploy Your <br/>
                    <span className="text-[#00D9FF] drop-shadow-[0_0_20px_rgba(0,217,255,0.5)]">Digital Presence?</span>
                </h2>
                
                <div className="flex flex-col sm:flex-row gap-6 mt-6 relative z-10">
                    <a 
                        href={whatsappUrl} 
                        target="_blank" rel="noopener noreferrer"
                        className="px-10 py-5 bg-[#00D9FF] text-black font-black uppercase tracking-widest rounded-xl hover:shadow-[0_0_40px_rgba(0,217,255,0.6)] hover:scale-105 transition-all flex items-center justify-center gap-3"
                    >
                        Enroll Package
                        <ArrowRight className="w-6 h-6" />
                    </a>
                    <Link 
                        to="/contact" 
                        className="px-10 py-5 bg-transparent border-2 border-white/20 text-white font-bold uppercase tracking-widest rounded-xl hover:bg-white/10 hover:border-white/50 transition-all flex items-center justify-center"
                    >
                        Book Strategy Call
                    </Link>
                </div>
            </section>
        </div>
    );
};
