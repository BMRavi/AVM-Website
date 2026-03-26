import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  // Parallax transform variables
  const imgY = useTransform(scrollYProgress, [0, 1], [-50, 50]);
  const badgeY = useTransform(scrollYProgress, [0, 1], [30, -80]);

  return (
    <section id="about-us" ref={ref} className="py-32 bg-cream relative overflow-hidden">
      <div className="absolute top-0 w-full h-[1px] bg-gradient-to-r from-transparent via-burgundy/10 to-transparent"></div>
      
      <div className="container mx-auto px-4 md:px-8 max-w-[1400px]">
        <div className="flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
          
          {/* Left Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="lg:w-5/12 pt-10"
          >
            <h4 className="text-burgundy font-bold tracking-[0.2em] uppercase mb-6 text-sm flex items-center gap-4">
              <span className="w-8 h-[2px] bg-burgundy"></span>
              Our Prestige
            </h4>
            <h2 className="text-5xl md:text-7xl font-serif text-[#1a1717] mb-10 leading-[1.1] tracking-tight">
              Thirty Years <br/>
              <span className="italic text-burgundy font-light">of Unrivaled Mastery</span>
            </h2>
            <div className="space-y-8 text-[#645e5e] text-xl leading-[1.8] font-light">
              <p>
                Headquartered in the vibrant heart of Dubai, <strong className="font-semibold text-[#1a1717]">AVM General Trading LLC</strong> has cemented its legacy as a titan of international commerce for over three decades. Our core expertise lies in identifying and securing top-tier assets from India, expertly navigating them throughout the Middle East, Africa, and Southeast Asia.
              </p>
              <p>
                Spanning from the finest luxury fragrances to mission-critical industrial hardware, our expansive portfolio is meticulously engineered to empower elite global enterprises through unparalleled scale, precision, and absolute trust.
              </p>
            </div>
            
            <div className="mt-14 pt-10 border-t border-burgundy/10">
              <div className="flex gap-12">
                <div>
                  <h5 className="font-serif text-4xl text-[#1a1717] mb-2">15+</h5>
                  <p className="text-sm font-bold tracking-widest text-[#938a8a] uppercase">Global Markets</p>
                </div>
                <div>
                  <h5 className="font-serif text-4xl text-[#1a1717] mb-2">30k+</h5>
                  <p className="text-sm font-bold tracking-widest text-[#938a8a] uppercase">SKUs Sourced</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Parallax Image floating composition */}
          <div className="lg:w-7/12 relative mt-10 lg:mt-0 h-[600px] w-full hidden md:block">
            <motion.div 
              style={{ y: imgY }}
              className="absolute right-0 top-0 w-4/5 h-[650px] rounded-[40px] overflow-hidden shadow-2xl z-10"
            >
              <img 
                src="/about_handshake.png" 
                alt="Business Handshake Dubai" 
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#3a2024]/10 mix-blend-color-burn"></div>
            </motion.div>
            
            {/* Floating 30+ Years Parallax Badge */}
            <motion.div 
              style={{ y: badgeY }}
              className="absolute left-0 bottom-32 bg-burgundy/95 backdrop-blur-xl border border-white/10 text-[#f7f4ec] p-12 rounded-[40px] shadow-[0_30px_60px_rgba(107,29,46,0.3)] flex flex-col justify-center items-center w-64 h-64 z-20"
            >
              <span className="text-7xl font-serif font-bold mb-3 drop-shadow-md">30+</span>
              <span className="text-sm font-sans tracking-[0.2em] uppercase font-bold text-center text-[#ebc578]">Years in Trade</span>
            </motion.div>

            {/* Aesthetic accent shapes */}
            <div className="absolute -right-10 -bottom-10 w-64 h-64 border border-burgundy/20 rounded-full z-0"></div>
            <div className="absolute left-32 top-10 w-32 h-32 bg-[#ebc578]/10 rounded-full blur-3xl z-0"></div>
          </div>
          
          {/* Mobile Image Fallback */}
          <div className="w-full relative mt-16 md:hidden">
             <div className="rounded-3xl overflow-hidden shadow-2xl h-[400px]">
                <img 
                  src="/about_handshake.png" 
                  alt="Business Handshake" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="absolute -bottom-8 -left-4 bg-burgundy text-[#f7f4ec] p-8 rounded-3xl shadow-2xl flex flex-col justify-center items-center w-40 h-40 z-20">
                <span className="text-4xl font-serif font-bold mb-2">30+</span>
                <span className="text-xs tracking-widest text-center text-[#ebc578] font-bold">Years in Trade</span>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}
