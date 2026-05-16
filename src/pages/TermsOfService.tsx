import React from 'react';

export const TermsOfService: React.FC = () => {
  return (
    <main className="relative w-full min-h-screen bg-[#050505]/70 backdrop-blur-sm text-[#A0A8B8] font-sans overflow-x-hidden selection:bg-[#00D9FF] selection:text-black pb-32">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#8B5CF6] opacity-5 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      
      <article className="max-w-4xl mx-auto px-6 pt-32 relative z-20">
        <div className="mb-16">
          <span className="text-[#00D9FF] text-sm font-bold tracking-widest uppercase mb-4 block font-display">Legal</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 font-display">Terms of <span className="text-[#00D9FF]">Service.</span></h1>
          <p className="text-xl mb-12">The rules of engagement for engineering your digital empire.</p>
        </div>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Acceptance of Terms</h2>
          <p>By accessing our website or retaining our services, you agree to be bound by these terms.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Services Overview</h2>
          <p>GrowthGrid Digital provides high-performance web development, cinematic video editing, and performance marketing services.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">User Responsibilities</h2>
          <p>Clients must provide timely feedback, necessary brand assets, and the required ad spend capital for Meta/Google campaigns.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-[#00D9FF]/30 backdrop-blur-md prose prose-invert prose-lg max-w-none relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-[#00D9FF]"></div>
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Payments & Pricing</h2>
          <p className="font-bold text-white">All advance payments and upfront deposits are strictly 100% NON-REFUNDABLE under any circumstances. Once a project commences and the initial infrastructure is deployed, the advance fee secures our engineering time and resources and cannot be returned.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Intellectual Property</h2>
          <p>Upon full and final payment, the final engineered website or video assets are transferred to the client. GrowthGrid retains the right to showcase the work in our portfolio.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Limitation of Liability</h2>
          <p>We are not liable for business losses, ad account bans by third-party platforms (Meta/Google), or server outages beyond our control.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Service Modifications</h2>
          <p>We reserve the right to modify or discontinue services with notice.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Termination</h2>
          <p>We reserve the right to terminate the contract if client behavior is abusive or if payments are severely delayed.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Contact Information</h2>
          <p>Inquiries regarding these terms should be sent to growthgriddigital@gmail.com.</p>
        </section>

        <p className="text-sm text-[#00D9FF] mt-12 font-mono">Last Updated: May 2026</p>
      </article>
    </main>
  );
};
