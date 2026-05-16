import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const mainLinks = [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-[#050505]/90 backdrop-blur-md border-b border-white/5 px-6 py-4 flex items-center justify-between">
      {/* Left: Logo */}
      <Link to="/" className="flex items-center gap-3 cursor-pointer group flex-shrink-0">
        <img src="/logo-img.png" alt="GrowthGrid Digital logo" className="w-10 h-10 rounded-full object-cover transition-transform group-hover:scale-105" />
        <span className="font-display font-bold text-xl tracking-tight text-white hidden sm:block">
          GrowthGrid Digital
        </span>
      </Link>

      {/* Center: Flat Links (Desktop Only) */}
      <div className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#A0A8B8]">
        {mainLinks.map((link) => (
          <Link key={link.name} to={link.path} className="hover:text-white transition-colors">
            {link.name}
          </Link>
        ))}
        
        {/* The "Legal" Dropdown */}
        <div className="relative group cursor-pointer py-2">
          <span className="hover:text-white transition-colors flex items-center gap-1">
            Legal 
            <svg className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </span>
          <div className="absolute top-full left-0 mt-2 w-48 bg-[#0A0A0F] border border-white/10 rounded-xl p-4 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 flex flex-col gap-3">
            <Link to="/privacy-policy" className="text-xs text-[#A0A8B8] hover:text-[#00D9FF] transition-colors">Privacy Policy</Link>
            <Link to="/terms-of-service" className="text-xs text-[#A0A8B8] hover:text-[#00D9FF] transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>

      {/* Right: Action Button & Hamburger */}
      <div className="flex items-center gap-4 flex-shrink-0">
        <a href="tel:+919371498275" className="hidden sm:inline-block px-5 py-2 rounded-full text-xs font-bold text-[#050505] bg-[#00D9FF] hover:bg-white hover:shadow-[0_0_20px_rgba(0,217,255,0.4)] transition-all duration-300">
          Book Call
        </a>
        <a href="tel:+919371498275" className="sm:hidden px-4 py-2 rounded-full text-xs font-bold text-[#050505] bg-[#00D9FF] hover:bg-white transition-all duration-300">
          Book
        </a>
        
        {/* Hamburger Icon for Mobile */}
        <button 
          className="lg:hidden flex justify-center items-center w-10 h-10 rounded-full border border-white/10 hover:bg-white/5 hover:border-white/20 transition-all focus:outline-none text-white"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Slide-Down Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -20, height: 0 }}
            className="absolute top-full left-0 w-full bg-[#050505]/90 backdrop-blur-3xl border-b border-white/5 p-6 flex flex-col gap-5 shadow-2xl overflow-hidden lg:hidden"
          >
            {mainLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-lg text-white/80 hover:text-white transition-colors"
              >
                {link.name}
              </Link>
            ))}
            
            <div className="flex flex-col gap-3">
              <span className="text-lg text-white/80">Legal</span>
              <div className="flex flex-col gap-3 pl-4 border-l border-white/10 ml-2">
                <Link to="/privacy-policy" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-[#A0A8B8] hover:text-[#00D9FF] transition-colors">Privacy Policy</Link>
                <Link to="/terms-of-service" onClick={() => setIsMobileMenuOpen(false)} className="text-base text-[#A0A8B8] hover:text-[#00D9FF] transition-colors">Terms of Service</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
