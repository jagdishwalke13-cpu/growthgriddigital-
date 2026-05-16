import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#020202] pt-24 pb-12 px-6 md:px-20 border-t border-[#00D9FF]/20 relative overflow-hidden">
      {/* Top Section (The Massive CTA) */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-24 border-b border-white/10 pb-16">
        <h2 className="text-[12vw] md:text-[6vw] font-black leading-none uppercase font-display tracking-tighter">
          GrowthGrid <br/><span className="text-[#00D9FF]">Digital.</span>
        </h2>
        
        {/* Direct WhatsApp Button */}
        <a 
          href="https://wa.me/919371498275" 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-8 md:mt-0 inline-flex items-center gap-3 px-8 py-4 rounded-full bg-[#25D366] text-black font-extrabold text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(37,211,102,0.4)]"
        >
          <svg viewBox="0 0 24 24" className="w-6 h-6 fill-current">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
          </svg> 
          Chat on WhatsApp
        </a>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        
        {/* Col 1 (Brand) */}
        <div>
          <p className="text-white font-medium text-lg font-display tracking-tight leading-relaxed">
            Engineering absolute<br/>digital dominance.
          </p>
        </div>
        
        {/* Col 2 (Navigation) */}
        <div>
          <nav className="flex flex-col space-y-4">
            <Link to="/" className="text-[#A0A8B8] hover:text-white hover:translate-x-1 transition-all">Home</Link>
            <Link to="/services" className="text-[#A0A8B8] hover:text-white hover:translate-x-1 transition-all">Services</Link>
            <Link to="/portfolio" className="text-[#A0A8B8] hover:text-white hover:translate-x-1 transition-all">Portfolio</Link>
            <Link to="/about" className="text-[#A0A8B8] hover:text-white hover:translate-x-1 transition-all">About Us</Link>
            <Link to="/contact" className="text-[#A0A8B8] hover:text-white hover:translate-x-1 transition-all">Contact</Link>
          </nav>
        </div>
        
        {/* Col 3 (Legal) */}
        <div>
          <nav className="flex flex-col space-y-4">
            <Link to="/privacy-policy" className="text-[#A0A8B8] hover:text-white hover:translate-x-1 transition-all">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-[#A0A8B8] hover:text-white hover:translate-x-1 transition-all">Terms of Service</Link>
          </nav>
        </div>
        
        {/* Col 4 (Contact Info) */}
        <div>
          <div className="flex flex-col space-y-4 text-[#A0A8B8]">
            <a href="mailto:growthgriddigital@gmail.com" className="hover:text-white transition-colors break-words">growthgriddigital@gmail.com</a>
            <a href="tel:+919371498275" className="hover:text-white transition-colors">+91 93714 98275</a>
            <p className="leading-relaxed mt-2">
              Near St. Jhon high school pulgaon,<br/>
              Nachhangaon, PULGAON,<br/>
              MAHARASHTRA, 442302, India
            </p>
          </div>
        </div>
        
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between text-[#A0A8B8] text-sm border-t border-white/10 pt-8">
        <p>© 2026 GrowthGrid Digital. All rights reserved.</p>
        <p className="mt-4 md:mt-0">Engineered with precision.</p>
      </div>
      
    </footer>
  );
};
