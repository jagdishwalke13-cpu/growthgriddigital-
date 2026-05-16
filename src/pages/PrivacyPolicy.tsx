import React from 'react';

export const PrivacyPolicy: React.FC = () => {
  return (
    <main className="relative w-full min-h-screen bg-[#050505]/70 backdrop-blur-sm text-[#A0A8B8] font-sans overflow-x-hidden selection:bg-[#00D9FF] selection:text-black pb-32">
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-[#8B5CF6] opacity-5 blur-[150px] rounded-full pointer-events-none -z-10"></div>
      
      <article className="max-w-4xl mx-auto px-6 pt-32 relative z-20">
        <div className="mb-16">
          <span className="text-[#00D9FF] text-sm font-bold tracking-widest uppercase mb-4 block font-display">Legal</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-6 font-display">Privacy <span className="text-[#8B5CF6]">Policy.</span></h1>
          <p className="text-xl mb-12">How we handle, protect, and respect your data.</p>
        </div>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Introduction</h2>
          <p>Welcome to GrowthGrid Digital. This privacy policy explains how we collect and use your information when you visit our website or use our digital services.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Information We Collect</h2>
          <p>Personal data (name, email, phone) provided via our Smart Inquiry Form, and non-personal usage data.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">How We Use Information</h2>
          <p>To engineer your digital ecosystems, communicate project updates, and optimize our campaigns.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Cookies & Analytics</h2>
          <p>We use cookies to analyze site traffic and enhance user experience.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Third-Party Services</h2>
          <p>We may share data with secure third-party tools (like hosting providers, Meta/Google Ads platforms) strictly for project execution.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Data Protection</h2>
          <p>We implement bank-grade security measures and premium encryption to prevent unauthorized access.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">User Rights</h2>
          <p>You have the right to access, update, or request deletion of your personal data at any time.</p>
        </section>

        <section className="mb-12 p-8 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-md prose prose-invert prose-lg max-w-none">
          <h2 className="text-2xl text-white font-bold mb-4 font-display !mt-0">Contact Information</h2>
          <p>If you have questions, reach us at growthgriddigital@gmail.com or visit us at Pulgaon, Maharashtra, 442302, India.</p>
        </section>

        <p className="text-sm text-[#00D9FF] mt-12 font-mono">Last Updated: May 2026</p>
      </article>
    </main>
  );
};
