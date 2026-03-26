import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Parallax, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/pagination';

import { ChevronDown } from 'lucide-react';

const slides = [
  {
    id: 1,
    title1: "Bridging",
    title2: "Global",
    highlight: "Markets",
    subtitle: "Delivering unparalleled products with absolute global reach. We are your premier gateway for seamless wholesale distribution.",
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 2,
    title1: "A Legacy",
    title2: "of Proven",
    highlight: "Excellence",
    subtitle: "Empowering enterprises of every magnitude through unwavering reliability, absolute transparency, and over 30 years of market leadership.",
    image: "https://images.unsplash.com/photo-1494412651409-8963ce7935a7?q=80&w=2000&auto=format&fit=crop"
  },
  {
    id: 3,
    title1: "Sovereign",
    title2: "Fragrance",
    highlight: "Division",
    subtitle: "Curating and distributing the world's most prestigious luxury fragrances. Elevating core markets through our exclusive fulfillment network.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=2000&auto=format&fit=crop"
  }
];

// Staggered letters for the kinetic typography effect
const wordVariants = {
  hidden: { opacity: 0, y: 100 },
  visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 20 } }
};

const slideUpVariant = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.5, ease: "easeOut" } }
};

export default function Hero() {
  return (
    <section id="home" className="relative h-screen w-full bg-slate-900 overflow-hidden">
      <Swiper
        modules={[Autoplay, EffectFade, Parallax, Pagination]}
        effect="fade"
        parallax={true}
        speed={1500}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true, renderBullet: () => '<span class="swiper-pagination-bullet"></span>' }}
        loop={true}
        allowTouchMove={false}
        className="h-full w-full hero-swiper"
      >
        {slides.map((slide) => (
          <SwiperSlide key={slide.id}>
            {({ isActive }) => (
              <div className="relative w-full h-full overflow-hidden">
                {/* Background Parallax Image with Zoom Effect */}
                <div
                  data-swiper-parallax="30%"
                  className="absolute inset-0 w-full h-full bg-cover bg-center transition-transform duration-[12000ms] ease-out will-change-transform scale-110"
                  style={{
                    backgroundImage: `url(${slide.image})`,
                    transform: isActive ? 'scale(1.1)' : 'scale(1.0)'
                  }}
                />

                {/* Gradient overlay for text readability mapped to luxury lighting */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-slate-900/20" />

                {/* Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
                  <div className="max-w-5xl mx-auto z-10 w-full">
                    <AnimatePresence mode="wait">
                      {isActive && (
                        <motion.div
                          initial="hidden"
                          animate="visible"
                          exit="hidden"
                          variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
                        >
                          <motion.span variants={slideUpVariant} className="uppercase tracking-[0.3em] text-xs md:text-sm text-[#f7f4ec]/70 font-sans font-bold mb-6 inline-block">
                            AVM GENERAL TRADING
                          </motion.span>

                          <h1 className="text-5xl md:text-7xl lg:text-[110px] font-serif text-white leading-[1.05] mb-8 tracking-tight drop-shadow-2xl">
                            <span className="block overflow-hidden pb-2">
                              {/* Create sliding up words */}
                              <motion.span variants={wordVariants} className="inline-block">{slide.title1}</motion.span>
                            </span>
                            {slide.title2 && (
                              <span className="block overflow-hidden pb-4">
                                <motion.span variants={wordVariants} className="inline-block text-[#f7f4ec]/80">{slide.title2}</motion.span>{' '}
                                <motion.span variants={wordVariants} className="inline-block text-[#ebc578]">{slide.highlight}</motion.span>
                              </span>
                            )}
                            {!slide.title2 && (
                              <span className="block overflow-hidden pb-4">
                                <motion.span variants={wordVariants} className="inline-block text-[#ebc578]">{slide.highlight}</motion.span>
                              </span>
                            )}
                          </h1>

                          <motion.p variants={slideUpVariant} className="text-[#f7f4ec]/90 font-sans text-lg md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-light">
                            {slide.subtitle}
                          </motion.p>

                          <motion.div variants={slideUpVariant}>
                            <a href="#products" className="inline-block bg-[#f7f4ec] hover:bg-white text-burgundy px-12 py-5 rounded-full font-bold tracking-[0.2em] uppercase text-xs transition-all shadow-2xl hover:shadow-[0_20px_40px_rgba(255,255,255,0.15)] hover:-translate-y-1">
                              Discover Portfolio
                            </a>
                          </motion.div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            )}
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Down indicator */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20">
        <motion.a
          href="#about-us"
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          className="text-white/40 hover:text-white transition-colors block drop-shadow-lg"
        >
          <ChevronDown className="w-8 h-8 stroke-1" />
        </motion.a>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .hero-swiper .swiper-pagination-bullet {
          width: 30px;
          height: 3px;
          background: #ffffff;
          opacity: 0.3;
          border-radius: 0;
          transition: all 0.5s ease;
        }
        .hero-swiper .swiper-pagination-bullet-active {
          opacity: 1;
          background: #ebc578;
          width: 50px;
        }
      `}} />
    </section>
  );
}
