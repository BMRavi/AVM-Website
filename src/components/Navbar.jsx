import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = ['HOME', 'ABOUT', 'PRODUCTS', 'WHY US', 'CONTACT'];

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'bg-[#f7f4ec]/70 backdrop-blur-2xl shadow-[0_8px_32px_rgba(107,29,46,0.06)] border-b border-white/50 py-4' 
        : 'bg-transparent py-8'
    }`}>
      <div className="container mx-auto px-6 lg:px-12 max-w-7xl flex justify-between items-center">
        <a href="#home" className="flex items-center hover:opacity-80 transition-opacity">
          <img src="/avm_logo.png" alt="AVM General Trading" className={`${scrolled ? 'h-12' : 'h-14'} transition-all drop-shadow-sm`} />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-10 items-center font-sans text-xs font-bold tracking-[0.2em] text-burgundy">
          {links.map((link) => (
            <a 
              key={link} 
              href={`#${link === 'ABOUT' ? 'about-us' : link === 'WHY US' ? 'services' : link.toLowerCase().replace(' ', '-')}`}
              className="relative group py-2 hover:opacity-80 transition-opacity"
            >
              <span>{link}</span>
              <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-burgundy group-hover:w-full transition-all duration-300 ease-out"></span>
            </a>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden p-2 -mr-2 text-burgundy" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.nav 
            initial={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
            className="absolute top-full left-0 w-full bg-[#f7f4ec]/95 backdrop-blur-3xl shadow-2xl flex flex-col px-6 py-4 text-slate-900 md:hidden border-t border-white/50 overflow-hidden"
          >
            {links.map((link, idx) => (
              <motion.a 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                key={link} 
                href={`#${link === 'ABOUT' ? 'about-us' : link === 'WHY US' ? 'services' : link.toLowerCase().replace(' ', '-')}`}
                className="py-5 border-b border-burgundy/10 text-sm font-bold tracking-widest text-burgundy focus:opacity-80 transition-opacity"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </motion.a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
