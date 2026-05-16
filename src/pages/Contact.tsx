import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus } from 'lucide-react';

export const Contact: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState("");
  const [message, setMessage] = useState("");
  const [selectedService, setSelectedService] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const scriptURL = "https://script.google.com/macros/s/AKfycbznevuqk7hG4oIPNrggF1YDnbyrHVZDtOfDQahNu54genGXgR84UzG8PLtJ-LSRajxYLQ/exec"; 

    try {
      await fetch(scriptURL, {
        method: "POST",
        mode: "no-cors",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify({
          name: name,
          email: email,
          phone: phone,
          brand: brand,
          service: selectedService,
          message: message
        })
      });

      setIsSuccess(true);
      setName(""); setEmail(""); setPhone(""); setBrand(""); setMessage(""); setSelectedService("");
    } catch (error) {
      console.error("Transmission interruption:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const toggleFaq = (index: number) => {
    if (activeFaq === index) {
      setActiveFaq(null);
    } else {
      setActiveFaq(index);
    }
  };

  const faqs = [
    {
      question: "Do you work with international clients?",
      answer: "Yes, we build global ecosystems. Our processes are remote-first, allowing us to seamlessly collaborate with elite brands worldwide."
    },
    {
      question: "How does the monthly retainer work?",
      answer: "It covers web maintenance, ads, and video editing under one flat fee. This ensures you have an entire department dedicated to your growth without the overhead of hiring individually."
    },
    {
      question: "What is the typical project timeline?",
      answer: "Minimum 2-4 weeks depending on the complexity of the digital infrastructure. We prioritize speed to market without sacrificing a single pixel of quality."
    }
  ];

  return (
    <main className="relative w-full min-h-screen bg-[#050505]/70 backdrop-blur-sm text-white font-sans overflow-x-hidden selection:bg-[#00D9FF] selection:text-black pt-20">
      
      {/* SECTION 1: CONTACT HERO (THE INITIATION) */}
      <section className="min-h-[60vh] flex flex-col justify-end items-start px-6 md:px-20 pb-20 relative z-20">
        {/* Ambient Mesh */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-[#00D9FF]/20 via-[#8B5CF6]/10 to-[#050505] blur-[150px] -z-10 animate-pulse-slow"></div>
        
        <motion.span 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[#00D9FF] text-sm font-bold tracking-[0.3em] uppercase mb-6 block font-display"
        >
          Initiate Contact
        </motion.span>
        
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-7xl md:text-[9rem] font-extrabold tracking-tighter mb-6 leading-[0.9] uppercase font-display"
        >
          Let's Build <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6]">Your Empire.</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[#A0A8B8] text-xl md:text-2xl max-w-3xl leading-relaxed font-light"
        >
          Whether you need a high-performance web architecture, aggressive performance marketing, or cinematic video storytelling—our team is ready to scale your brand.
        </motion.p>
      </section>

      {/* SECTION 2 & 3: MISSION CONTROL & SMART INQUIRY FORM */}
      <section className="border-t border-white/5 relative z-30">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 px-6 md:px-20 py-24 max-w-[100rem] mx-auto">
          
          {/* Left Column (Mission Control / Process Preview) */}
          <div className="flex flex-col gap-12 lg:sticky top-32 h-fit">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-[#00D9FF]/10 border border-[#00D9FF]/30 text-[#00D9FF] w-fit font-medium">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00D9FF] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#00D9FF]"></span>
              </span> 
              Currently Accepting New Projects
            </div>
            
            <h3 className="text-3xl font-bold font-display tracking-tight">
              Response Time: <span className="text-[#A0A8B8]">Under 24 Hours</span>
            </h3>
            
            <div className="flex flex-col gap-8 mt-4">
              <div>
                <h4 className="text-xl font-bold text-white mb-2 font-display">01. Discovery</h4>
                <p className="text-[#A0A8B8] leading-relaxed">We analyze your current digital footprint and uncover hidden bottlenecks.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2 font-display">02. Strategy Call</h4>
                <p className="text-[#A0A8B8] leading-relaxed">We map out a bespoke scaling blueprint tailored entirely to your vertical.</p>
              </div>
              <div>
                <h4 className="text-xl font-bold text-white mb-2 font-display">03. Execution</h4>
                <p className="text-[#A0A8B8] leading-relaxed">We engineer your digital dominance and deploy the ecosystem.</p>
              </div>
            </div>
          </div>
          
          {/* Right Column (Smart Project Inquiry Form) */}
          <div>
            <form onSubmit={handleSubmit} className="flex flex-col gap-8 bg-white/5 backdrop-blur-2xl border border-white/10 p-10 md:p-14 rounded-[3rem] shadow-2xl">
              
              <div className="flex flex-col gap-2">
                <input value={name} onChange={(e) => setName(e.target.value)} type="text" placeholder="Your Name" required className="w-full bg-transparent border-b border-white/20 pb-4 text-xl text-white focus:outline-none focus:border-[#00D9FF] transition-colors placeholder:text-white/30" />
              </div>
              
              <div className="flex flex-col gap-2">
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="Your Email Address" required className="w-full bg-transparent border-b border-white/20 pb-4 text-xl text-white focus:outline-none focus:border-[#00D9FF] transition-colors placeholder:text-white/30" />
              </div>
              
              <div className="flex flex-col gap-2">
                <input value={phone} onChange={(e) => setPhone(e.target.value)} type="tel" placeholder="Your Phone Number" className="w-full bg-transparent border-b border-white/20 pb-4 text-xl text-white focus:outline-none focus:border-[#00D9FF] transition-colors placeholder:text-white/30" />
              </div>
              
              <div className="flex flex-col gap-2">
                <input value={brand} onChange={(e) => setBrand(e.target.value)} type="text" placeholder="Brand / Company Name" className="w-full bg-transparent border-b border-white/20 pb-4 text-xl text-white focus:outline-none focus:border-[#00D9FF] transition-colors placeholder:text-white/30" />
              </div>
              
              <div className="flex flex-col gap-4 mt-6">
                <label className="text-sm text-[#A0A8B8] uppercase tracking-widest font-bold">What do you need?</label>
                <div className="flex flex-wrap gap-3">
                   <button type="button" onClick={() => setSelectedService("Web Architecture")} className={`px-5 py-2 rounded-full border border-white/20 text-sm font-medium hover:bg-white/10 hover:border-[#00D9FF] transition-colors ${selectedService === "Web Architecture" ? "bg-[#00D9FF] text-black border-[#00D9FF]" : ""}`}>Web Architecture</button>
                   <button type="button" onClick={() => setSelectedService("Performance Ads")} className={`px-5 py-2 rounded-full border border-white/20 text-sm font-medium hover:bg-white/10 hover:border-[#8B5CF6] transition-colors ${selectedService === "Performance Ads" ? "bg-[#8B5CF6] text-white border-[#8B5CF6]" : ""}`}>Performance Ads</button>
                   <button type="button" onClick={() => setSelectedService("Cinematic Video")} className={`px-5 py-2 rounded-full border border-white/20 text-sm font-medium hover:bg-white/10 hover:border-[#00D9FF] transition-colors ${selectedService === "Cinematic Video" ? "bg-[#00D9FF] text-black border-[#00D9FF]" : ""}`}>Cinematic Video</button>
                   <button type="button" onClick={() => setSelectedService("The Complete Retainer")} className={`px-5 py-2 rounded-full border border-white/20 text-sm font-medium hover:bg-white/10 hover:border-[#8B5CF6] transition-colors ${selectedService === "The Complete Retainer" ? "bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] text-black border-transparent" : ""}`}>The Complete Retainer</button>
                </div>
              </div>
              
              <div className="flex flex-col gap-2 mt-4">
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Tell us about your project, goals, and current revenue..." required className="w-full bg-transparent border-b border-white/20 pb-4 text-xl text-white focus:outline-none focus:border-[#00D9FF] transition-colors placeholder:text-white/30 h-32 resize-none"></textarea>
              </div>
              
              <button disabled={isSubmitting || isSuccess} type="submit" className={`w-full py-6 rounded-2xl ${isSuccess ? 'bg-gradient-to-r from-[#25D366] to-[#1DA851] text-white' : 'bg-gradient-to-r from-[#00D9FF] to-[#8B5CF6] text-black'} font-extrabold text-xl ${!isSuccess && 'hover:scale-[1.02]'} transition-transform shadow-[0_0_40px_rgba(0,217,255,0.4)] mt-4 font-display uppercase tracking-wide ${isSubmitting ? 'animate-pulse' : ''}`}>
                {isSubmitting ? "SENDING TRANSMISSION..." : isSuccess ? "TRANSMISSION SUCCESSFUL ✓" : "Send Transmission"}
              </button>
            </form>
          </div>
          
        </div>
      </section>

      {/* SECTION 4: DIRECT CONTACT ECOSYSTEM */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 px-6 md:px-12 lg:px-20 py-24 border-t border-white/5 bg-[#0A0A0F]/70 backdrop-blur-sm relative z-20">
        
        <div className="p-8 md:p-12 lg:p-10 rounded-[2rem] border border-white/5 bg-[#050505]/70 backdrop-blur-sm hover:border-[#00D9FF]/50 transition-colors group flex flex-col justify-center overflow-hidden">
          <h4 className="text-[#A0A8B8] text-sm md:text-base uppercase tracking-widest mb-4 font-bold">Direct Email</h4>
          <a href="mailto:growthgriddigital@gmail.com" className="text-sm sm:text-base md:text-xl lg:text-base xl:text-lg font-bold group-hover:text-[#00D9FF] transition-colors font-display break-all">growthgriddigital@gmail.com</a>
        </div>
        
        <div className="p-8 md:p-12 lg:p-10 rounded-[2rem] border border-white/5 bg-[#050505]/70 backdrop-blur-sm hover:border-[#00D9FF]/50 transition-colors group flex flex-col justify-center overflow-hidden">
          <h4 className="text-[#A0A8B8] text-sm md:text-base uppercase tracking-widest mb-4 font-bold">Direct Lines</h4>
          <div className="flex flex-col gap-3">
            <a href="tel:+919371498275" className="text-2xl md:text-4xl lg:text-2xl xl:text-3xl font-bold group-hover:text-[#00D9FF] transition-colors whitespace-nowrap font-display">+91 93714 98275</a>
            <a href="tel:+917821949503" className="text-2xl md:text-4xl lg:text-2xl xl:text-3xl font-bold group-hover:text-[#00D9FF] transition-colors whitespace-nowrap font-display">+91 78219 49503</a>
          </div>
        </div>
        
        <div className="p-8 md:p-12 lg:p-10 rounded-[2rem] border border-white/5 bg-[#050505]/70 backdrop-blur-sm hover:border-[#00D9FF]/50 transition-colors group flex flex-col justify-center overflow-hidden">
          <h4 className="text-[#A0A8B8] text-sm md:text-base uppercase tracking-widest mb-4 font-bold">Headquarters</h4>
          <p className="text-lg md:text-2xl lg:text-lg xl:text-xl text-white font-medium leading-relaxed">
            Near St. Jhon high school pulgaon,<br/>
            Nachhangaon, PULGAON,<br/>
            MAHARASHTRA, 442302, India
          </p>
        </div>
        
      </section>

      {/* SECTION 8: FAQ MINI SYSTEM */}
      <section className="max-w-4xl mx-auto px-6 py-32 relative z-20">
        <h2 className="text-5xl font-bold mb-16 text-center font-display tracking-tight">Transmission FAQs.</h2>
        
        <div className="flex flex-col">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-white/10 py-6" onClick={() => toggleFaq(idx)}>
              <div className="flex justify-between items-center cursor-pointer group">
                <h3 className="text-xl font-bold text-white group-hover:text-[#00D9FF] transition-colors font-display pr-8">{faq.question}</h3>
                <div className="text-white/50 group-hover:text-[#00D9FF] transition-colors">
                  {activeFaq === idx ? <Minus size={24} /> : <Plus size={24} />}
                </div>
              </div>
              <AnimatePresence>
                {activeFaq === idx && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-[#A0A8B8] mt-6 leading-relaxed text-lg">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

    </main>
  );
};
