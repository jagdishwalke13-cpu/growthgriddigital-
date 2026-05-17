import React, { useState, useEffect, useRef, memo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { CheckCircle, ArrowRight, Instagram, Facebook, MessageCircle, BarChart, ChevronDown, Repeat, Zap, Eye, Target } from 'lucide-react';

const REEL_POSTER = '/reel-poster.svg';

type ReelCardProps = {
    reelUrl: string;
    index: number;
    isActive: boolean;
    isPlaying: boolean;
    onTogglePlayback: (index: number) => void;
};

const ReelCard = memo(({ reelUrl, index, isActive, isPlaying, onTogglePlayback }: ReelCardProps) => {
    const videoRef = useRef<HTMLVideoElement | null>(null);

    const togglePlayback = () => {
        onTogglePlayback(index);
    };

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        if (!isActive || !isPlaying) {
            video.pause();
            if (video.currentTime > 0) {
                video.currentTime = 0;
            }
            return;
        }

        video.play().catch(() => {
            onTogglePlayback(index);
        });
    }, [index, isActive, isPlaying, onTogglePlayback]);

    return (
        <div
            key={index}
            onClick={togglePlayback}
            role="button"
            tabIndex={0}
            onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    togglePlayback();
                }
            }}
            className="w-[250px] h-full bg-[#050505] rounded-[2rem] border-2 border-white/10 flex flex-col overflow-hidden group relative hover:border-[#1E90FF]/50 transition-colors max-h-[550px] cursor-pointer"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-[#061126] via-[#0D1632] to-[#020509] z-0" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(0,217,255,0.22),_transparent_35%),radial-gradient(circle_at_bottom_right,_rgba(30,144,255,0.18),_transparent_20%)]" />
            <img
                src={REEL_POSTER}
                alt=""
                aria-hidden="true"
                className={`absolute inset-0 w-full h-full object-cover rounded-[inherit] transition-opacity duration-500 ${isPlaying ? 'opacity-0' : 'opacity-100'}`}
            />
            <video
                ref={videoRef}
                src={reelUrl}
                muted
                loop
                playsInline
                preload="metadata"
                poster={REEL_POSTER}
                className="absolute inset-0 w-full h-full object-cover transform-gpu will-change-transform backface-hidden rounded-[inherit] transition-opacity duration-500"
                style={{ opacity: isActive && isPlaying ? 1 : 0, imageRendering: 'optimizeSpeed' } as React.CSSProperties}
            />
            {!isActive || !isPlaying ? (
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-[#1E90FF]/20 border border-[#1E90FF]/50 flex items-center justify-center backdrop-blur-md shadow-[0_0_30px_rgba(30,144,255,0.2)]">
                        <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[18px] border-l-white border-b-[10px] border-b-transparent ml-1" />
                    </div>
                </div>
            ) : null}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-20 pointer-events-none"></div>
            <div className="absolute bottom-4 left-4 right-4 z-30 flex justify-between items-end">
                <div>
                    <div className="text-white font-bold text-sm mb-1 line-clamp-1">Cinematic Reel Showcase</div>
                    <div className="text-white/70 text-xs">Original Audio</div>
                </div>
                <div className="flex flex-col gap-2">
                    <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                        <span className="text-[8px] mt-1 text-white opacity-80">♥️</span>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-white/20 border border-white/30 flex items-center justify-center">
                        <MessageCircle className="w-3 h-3 text-white" />
                    </div>
                </div>
            </div>
        </div>
    );
});

export const SocialSystems: React.FC = () => {
    const [searchParams] = useSearchParams();
    const planParam = searchParams.get('plan') || 'launch';
    
    // Dynamic config based on plan
    let config = {
        title: "Launch Growth System",
        price: "₹7,999",
        desc: "A high-performance social media growth ecosystem engineered for brands that want stronger engagement, premium content, audience growth, and scalable digital presence.",
        features: ["2 Platforms", "10 Premium Posts", "3 Cinematic Reels", "3 Premium Flyers", "Hashtag Strategy", "Monthly Insights"],
        pills: ["Premium Posts", "Cinematic Reels", "Analytics Optimization"]
    };

    if (planParam === 'growth') {
        config = {
            title: "Growth Engine System",
            price: "₹9,999",
            desc: "A high-performance social media growth ecosystem engineered for brands that want stronger engagement, premium content, audience growth, and scalable digital presence.",
            features: ["13 Premium Posts", "5 Cinematic Reels", "GMB Optimization", "Community Management", "Engagement Opt", "Analytics Reports"],
            pills: ["Community Management", "Premium Content", "Engagement Opt"]
        };
    } else if (planParam === 'dominance') {
        config = {
            title: "Dominance Media System",
            price: "₹14,999",
            desc: "A high-performance social media growth ecosystem engineered for brands that want stronger engagement, premium content, audience growth, and scalable digital presence.",
            features: ["3 Platforms", "Paid Ads Support", "Weekly Reports", "Audience Scaling", "Influencer Strategy", "Daily Opt"],
            pills: ["Audience Scaling", "Ads Strategy", "Daily Optimization"]
        };
    }

    const whatsappMessage = encodeURIComponent(`Hello GrowthGrid Digital, I want to enroll in the ${config.title}.`);
    const whatsappUrl = `https://wa.me/919371498275?text=${whatsappMessage}`;

    const posts = [
        '/website post/post 1.png',
        '/website post/post 2.jpg',
        '/website post/post 3.png',
        '/website post/post 4.png',
        '/website post/post 5.png',
        '/website post/post 6.png',
        '/website post/post 7.png',
        '/website post/post 8.png',
        '/website post/post 9.png'
    ];

    const reels = [
        '/website reels/reels 1.mp4',
        '/website reels/reels 2.mp4',
        '/website reels/reels 3.mp4',
        '/website reels/reels 4.mp4',
        '/website reels/reels 5.mp4',
        '/website reels/reels 6.mp4',
        '/website reels/reels 7.mp4',
        '/website reels/reels 8.mp4',
        '/website reels/reels 9.mp4'
    ];

    const faqs = [
        { q: "How many reels are included?", a: `Depending on your plan, it ranges from 3 to 5 cinematic reels per month, perfectly scoped for your strategy.` },
        { q: "Do you provide captions?", a: "Yes, every post and reel comes with highly engaging, algorithm-friendly captions and tailored hashtags." },
        { q: "Is content strategy included?", a: "Absolutely. We don't just post; we create a month-long strategic plan based on your brand goals and audience behavior." },
        { q: "Will you manage posting?", a: "Yes, we handle scheduling and publishing across the agreed platforms so you can focus on your business." },
        { q: "Are analytics reports provided?", a: "We provide monthly or weekly performance insights based on your selected package." }
    ];

    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [activeReel, setActiveReel] = useState<number | null>(null);
    const [playingReel, setPlayingReel] = useState<number | null>(null);

    const handleReelToggle = (index: number) => {
        if (activeReel !== index) {
            setActiveReel(index);
            setPlayingReel(index);
            return;
        }

        setPlayingReel((prev) => (prev === index ? null : index));
    };

    return (
        <div className="bg-[#050505] text-white min-h-screen font-sans selection:bg-[#007BFF]/30 overflow-x-hidden pt-20">
            {/* Cinematic Particles & Fog background layer */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#0B1020]"></div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#1E90FF]/10 blur-[150px] rounded-full"></div>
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
                        <span className="inline-block px-4 py-1 rounded-full bg-[#00D9FF]/10 text-[#00D9FF] text-xs font-bold uppercase tracking-widest mb-6 border border-[#00D9FF]/20">Aggressive Engagement Driver</span>
                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black uppercase tracking-tighter mb-6 text-white drop-shadow-[0_0_15px_rgba(255,255,255,0.1)] leading-[0.9]">
                            {config.title.split(' ').map((word, i) => (
                                <span key={i} className={i === 0 ? "text-[#00D9FF]" : ""}>{word} <br className="hidden md:block"/></span>
                            ))}
                        </h1>
                        <div className="text-4xl font-black mb-6 text-[#00D9FF] tracking-tight">
                            {config.price} <span className="text-xl font-normal text-[#A0A8B8]">/ Monthly Retainer</span>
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
                             {/* Futuristic Command Center */}
                             <div className="w-full aspect-[4/5] bg-[#0B1020]/80 backdrop-blur-3xl border border-white/20 rounded-[2rem] shadow-[0_0_50px_rgba(0,123,255,0.2)] flex flex-col overflow-hidden relative z-10 group p-6">
                                <div className="flex justify-between items-center mb-6">
                                    <div className="flex gap-2">
                                        <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                                    </div>
                                    <div className="px-3 py-1 bg-white/10 font-mono text-xs text-[#00D9FF] rounded-full border border-[#00D9FF]/30">LIVE_DATA</div>
                                </div>
                                
                                {/* Mock Analytics */}
                                <div className="flex-1 flex flex-col gap-4">
                                     <div className="flex gap-4">
                                        <div className="flex-1 bg-white/5 rounded-2xl p-4 flex flex-col border border-white/5">
                                            <div className="text-xs text-white/50 mb-1">REACH</div>
                                            <div className="text-2xl font-black text-[#00D9FF]">248.5K</div>
                                            <div className="w-full h-1 bg-white/10 mt-auto rounded-full overflow-hidden"><div className="w-[85%] h-full bg-[#00D9FF]"></div></div>
                                        </div>
                                        <div className="flex-1 bg-white/5 rounded-2xl p-4 flex flex-col border border-white/5">
                                            <div className="text-xs text-white/50 mb-1">ENGAGEMENT</div>
                                            <div className="text-2xl font-black text-[#1E90FF]">12.4%</div>
                                            <div className="w-full h-1 bg-white/10 mt-auto rounded-full overflow-hidden"><div className="w-[60%] h-full bg-[#1E90FF]"></div></div>
                                        </div>
                                     </div>
                                     <div className="flex-1 bg-gradient-to-t from-[#007BFF]/20 to-transparent rounded-2xl border border-white/5 relative overflow-hidden group-hover:from-[#007BFF]/30 transition-colors">
                                        <svg className="absolute bottom-0 w-full h-[60px]" preserveAspectRatio="none" viewBox="0 0 100 100">
                                            <path d="M0,100 C20,80 40,90 60,40 C80,-10 100,60 100,60 L100,100 Z" fill="rgba(0, 217, 255, 0.2)" />
                                            <path d="M0,100 C30,60 50,70 70,20 C90,-30 100,40 100,40 L100,100 Z" fill="rgba(30, 144, 255, 0.4)" />
                                        </svg>
                                     </div>
                                </div>
                             </div>

                             {/* Floating Reel Preview */}
                             <motion.div 
                                className="absolute -bottom-8 -left-12 w-[160px] h-[280px] bg-[#020202] border border-white/20 rounded-[2rem] shadow-2xl flex flex-col p-2 z-20 overflow-hidden"
                                animate={{ y: [0, 15, 0] }}
                                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
                             >
                                 <div className="flex-1 border border-white/10 rounded-[1.5rem] bg-[#0B1020] relative overflow-hidden group-hover:border-[#00D9FF]/50 transition-colors">
                                    <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black to-transparent z-10 flex flex-col justify-end p-3">
                                        <div className="w-2/3 h-2 bg-white/30 rounded-full mb-2"></div>
                                        <div className="w-1/2 h-2 bg-white/20 rounded-full mb-3"></div>
                                        <div className="flex gap-2">
                                            <div className="w-5 h-5 rounded-full bg-white/10"></div>
                                            <div className="w-5 h-5 rounded-full bg-white/10"></div>
                                        </div>
                                    </div>
                                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center border border-white/20 z-20">
                                        <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-white border-b-[6px] border-b-transparent ml-1"></div>
                                    </div>
                                 </div>
                             </motion.div>

                             {/* Holographic UI Overlays */}
                             <div className="absolute top-16 -right-16 px-5 py-3 bg-[#020202]/80 backdrop-blur-md border border-[#1E90FF]/30 rounded-xl shadow-[0_0_20px_rgba(30,144,255,0.2)] z-30">
                                 <div className="flex items-center gap-3">
                                     <div className="w-2 h-2 rounded-full bg-[#1E90FF] animate-pulse"></div>
                                     <span className="text-sm font-mono text-[#1E90FF]">VIRAL_METRICS</span>
                                 </div>
                             </div>
                        </motion.div>
                    </motion.div>
                </div>
            </section>

            {/* SECTION 2: SOCIAL GROWTH OVERVIEW */}
            <section className="relative z-10 max-w-5xl mx-auto py-24 px-6 text-center">
                <h2 className="text-4xl md:text-5xl font-bold mb-8 uppercase tracking-tight">Engineered For <br/><span className="text-[#00D9FF]">Digital Dominance.</span></h2>
                <p className="text-xl md:text-2xl text-[#A0A8B8] leading-relaxed max-w-4xl mx-auto">
                    Designed for startups, creators, personal brands, and premium businesses. Our goal: stronger engagement, relentless reach, unwavering audience trust, and aggressive visual branding.
                </p>
            </section>

            {/* SECTION 3: WHAT'S INCLUDED (DYNAMIC ECOSYSTEM) */}
            <section className="relative z-10 px-6 md:px-20 py-24">
                 <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-black mb-12 text-center uppercase tracking-tight">System Core Modules</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {config.features.map((feature, i) => (
                            <div key={i} className="group bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl hover:border-[#1E90FF]/50 hover:-translate-y-2 hover:shadow-[0_0_30px_rgba(30,144,255,0.1)] transition-all duration-500 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-b from-[#1E90FF]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                <div className="w-12 h-12 rounded-xl bg-[#1E90FF]/10 flex items-center justify-center mb-6 border border-[#1E90FF]/20 group-hover:scale-110 transition-transform relative z-10">
                                    <CheckCircle className="w-6 h-6 text-[#1E90FF]" />
                                </div>
                                <h3 className="text-xl font-bold mb-3 relative z-10">{feature}</h3>
                                <p className="text-[#A0A8B8] leading-relaxed relative z-10">Optimized deliverable structured for maximum impact and audience retention.</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 4 & 5: CONTENT & REELS CINEMATIC SHOWCASE */}
            <section className="relative z-10 py-32 bg-[#020202] border-y border-white/5 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 mb-16 text-center">
                    <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tight">Cinematic <span className="text-[#1E90FF]">Visual Arrays</span></h2>
                    <p className="text-[#A0A8B8] mt-4 max-w-2xl mx-auto">Live content ecosystem preview combining posts, carousels, and high-retention cinematic reels.</p>
                </div>
                
                {/* Content Slider */}
                <div className="w-full flex gap-6 px-6 overflow-x-hidden relative h-[350px] mb-12">
                    <motion.div 
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                        className="flex gap-6 whitespace-nowrap min-w-max h-full"
                    >
                         {posts.map((item, i) => (
                            <div key={i} className="w-[300px] h-full bg-[#0B1020] rounded-2xl border border-white/10 flex flex-col overflow-hidden group relative">
                                <img src={item} alt={`Social Post ${i + 1}`} loading="lazy" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-6">
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-8 h-8 rounded-full border border-white/20 overflow-hidden bg-white/10"><img src={item} alt="Avatar" loading="lazy" className="w-full h-full object-cover" /></div>
                                        <div className="text-sm font-bold text-white">@premium_brand</div>
                                    </div>
                                    <div className="flex gap-4 text-white/80">
                                        <div className="flex items-center gap-1 text-sm"><CheckCircle className="w-4 h-4"/> 10k</div>
                                        <div className="flex items-center gap-1 text-sm"><MessageCircle className="w-4 h-4"/> 400</div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>

                {/* Reels Slider (Reverse) */}
                <div className="w-full flex gap-6 px-6 overflow-x-hidden relative h-[450px]">
                    <motion.div 
                        animate={{ x: ["-50%", "0%"] }}
                        transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
                        className="flex gap-6 whitespace-nowrap min-w-max h-full"
                    >
                         {reels.map((reelUrl, i) => (
                            <ReelCard
                                key={i}
                                reelUrl={reelUrl}
                                index={i}
                                isActive={activeReel === i}
                                isPlaying={playingReel === i}
                                onTogglePlayback={handleReelToggle}
                            />
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* SECTION 6: PLATFORM STRATEGY */}
            <section className="relative z-10 py-24 px-6 md:px-20">
                <div className="max-w-7xl mx-auto">
                    <h2 className="text-3xl font-black uppercase mb-16 text-center">Multi-Platform Ecosystem</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: "Instagram", icon: Instagram, color: "from-pink-500/20 to-purple-500/20", border: "hover:border-pink-500/50" },
                            { name: "Facebook", icon: Facebook, color: "from-blue-500/20 to-blue-600/20", border: "hover:border-blue-500/50" },
                            { name: "Google Business", icon: Target, color: "from-green-500/20 to-emerald-500/20", border: "hover:border-green-500/50" },
                            { name: "WhatsApp", icon: MessageCircle, color: "from-[#25D366]/20 to-[#128C7E]/20", border: "hover:border-[#25D366]/50" }
                        ].map((platform, i) => (
                            <div key={i} className={`flex flex-col items-center justify-center p-8 bg-white/5 border border-white/10 rounded-3xl ${platform.border} transition-all duration-300 relative overflow-hidden group`}>
                                <div className={`absolute inset-0 bg-gradient-to-b ${platform.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                                <platform.icon className="w-12 h-12 text-white mb-4 relative z-10 group-hover:scale-110 transition-transform" />
                                <span className="font-bold relative z-10 text-center">{platform.name}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 7: SYSTEM EXECUTION PROCESS (WORKFLOW) */}
            <section className="relative z-10 py-24 bg-[#0A0A0F] border-y border-[#1E90FF]/10 overflow-hidden">
                <div className="max-w-5xl mx-auto px-6 relative">
                    <h2 className="text-4xl md:text-5xl font-black mb-20 text-center uppercase">Execution Workflow</h2>
                    
                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-[2px] bg-white/10 -translate-x-1/2">
                            <motion.div 
                                className="absolute top-0 left-0 right-0 w-full bg-gradient-to-b from-[#1E90FF] to-transparent"
                                animate={{ top: ["-10%", "100%"] }}
                                transition={{ repeat: Infinity, duration: 3, ease: "linear" }}
                                style={{ height: "20%" }}
                            />
                        </div>

                        <div className="flex flex-col gap-12">
                            {[
                                { step: "01", title: "Brand Analysis", desc: "Deep dive into your market, competitors, and core messaging." },
                                { step: "02", title: "Strategy Blueprint", desc: "Mapping content pillars, posting schedules, and visual tone." },
                                { step: "03", title: "Content Production", desc: "Shooting, designing, and crafting elite social assets." },
                                { step: "04", title: "Editing & Motion", desc: "Applying cinematic cuts, motion hooks, and sound design." },
                                { step: "05", title: "Publishing System", desc: "Deploying content via optimized algorithms and hashtags." },
                                { step: "06", title: "Optimization & Scaling", desc: "Measuring analytics to iterate and scale reach aggressively." }
                            ].map((phase, i) => (
                                <div key={i} className={`flex flex-col md:flex-row items-center gap-8 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className={`w-full md:w-1/2 flex ${i % 2 === 0 ? 'md:justify-start' : 'md:justify-end'} pl-16 md:pl-0 relative`}>
                                         <div className="bg-[#050505] border border-white/10 p-6 rounded-2xl md:max-w-md w-full relative group hover:border-[#1E90FF]/50 transition-colors">
                                             <div className="text-4xl font-black text-white/5 absolute -top-4 -right-2 tracking-tighter">{phase.step}</div>
                                             <h3 className="text-xl font-bold mb-2 text-[#1E90FF]">{phase.title}</h3>
                                             <p className="text-[#A0A8B8]">{phase.desc}</p>
                                         </div>
                                         {/* Node */}
                                         <div className={`absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-[#0A0A0F] border-2 border-[#1E90FF] shadow-[0_0_15px_rgba(30,144,255,0.8)] z-10 left-[19px] md:left-auto ${i % 2 === 0 ? 'md:-left-[8px]' : 'md:-right-[8px]'}`}></div>
                                    </div>
                                    <div className="hidden md:block w-1/2"></div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 8: PERFORMANCE INTELLIGENCE SYSTEM (ANALYTICS) */}
            <section className="relative z-10 py-32 px-6 md:px-20 bg-[#050505] overflow-hidden">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div>
                        <h2 className="text-4xl md:text-5xl font-black uppercase mb-10">Data-Driven <br/><span className="text-[#00D9FF]">Intelligence</span></h2>
                        <div className="flex flex-col gap-8">
                            <div className="flex items-center gap-6">
                                <div>
                                    <div className="text-6xl font-black text-[#00D9FF]">+42%</div>
                                    <div className="text-[#A0A8B8] font-medium tracking-wide uppercase mt-1">Engagement Growth</div>
                                </div>
                            </div>
                            <div className="w-full h-[1px] bg-white/10"></div>
                            <div className="flex items-center gap-6">
                                <div>
                                    <div className="text-6xl font-black text-[#1E90FF]">3X</div>
                                    <div className="text-[#A0A8B8] font-medium tracking-wide uppercase mt-1">Better Reach</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Glowing Analytics Dashboard */}
                    <div className="relative">
                        <div className="absolute inset-0 bg-[#1E90FF]/10 blur-[120px] rounded-full z-0"></div>
                        <div className="bg-[#0B1020] border border-white/10 rounded-3xl p-8 relative z-10 shadow-2xl overflow-hidden">
                            <div className="flex justify-between items-end mb-8 border-b border-white/5 pb-4">
                                <h3 className="font-bold text-lg">Performance Matrix</h3>
                                <BarChart className="w-6 h-6 text-[#1E90FF]" />
                            </div>
                            <div className="h-[200px] flex items-end justify-between gap-2">
                                {[30, 45, 25, 60, 40, 75, 50, 90, 65, 100].map((h, i) => (
                                    <motion.div 
                                        key={i} 
                                        className="w-full bg-gradient-to-t from-[#1E90FF]/80 to-[#00D9FF] rounded-t-sm"
                                        initial={{ height: 0 }}
                                        whileInView={{ height: `${h}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                    ></motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 9: IDEAL FOR */}
            <section className="relative z-10 py-24 px-6 text-center border-t border-white/5">
                <h2 className="text-3xl font-black uppercase mb-12 text-white/40 tracking-wider">Engineered For Leaders</h2>
                <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto perspective-[500px]">
                    {["Coaches", "Clinics", "Restaurants", "Creators", "Startups", "E-Commerce", "Agencies", "Consultants"].map((item, i) => (
                        <div 
                            key={i} 
                            className="px-6 py-3 bg-white/5 border border-white/10 rounded-lg text-white/80 hover:bg-[#1E90FF]/20 hover:text-white transition-all cursor-default shadow-[0_0_15px_rgba(30,144,255,0)] hover:shadow-[0_0_15px_rgba(30,144,255,0.3)] hover:border-[#1E90FF]/50"
                        >
                            {item}
                        </div>
                    ))}
                </div>
            </section>

            {/* SECTION 10: SYSTEM QUESTIONS (FAQ) */}
            <section className="relative z-10 max-w-4xl mx-auto py-24 px-6 border-t border-white/5">
                <h2 className="text-4xl font-black text-center mb-16 uppercase">System Intelligence (FAQ)</h2>
                <div className="flex flex-col gap-4">
                    {faqs.map((faq, i) => (
                        <div 
                            key={i} 
                            className={`border border-white/10 rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === i ? 'bg-white/5 border-[#1E90FF]/30 shadow-[0_0_20px_rgba(30,144,255,0.05)]' : 'bg-transparent hover:bg-white/5'}`}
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

            {/* SECTION 11: MASSIVE FINAL CTA */}
            <section className="min-h-[60vh] flex flex-col items-center justify-center text-center relative overflow-hidden py-32 border-t border-[#00D9FF]/20 bg-[#020202]">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHBhdGggZD0iTTM5IDM5SDBWMGgzOXYzOXoiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgwLDIxNywyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-30"></div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#00D9FF]/10 blur-[150px] rounded-full pointer-events-none -z-10"></div>
                
                <h2 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter uppercase relative z-10 leading-[1.1]">
                    Ready To Scale Your <br/>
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
