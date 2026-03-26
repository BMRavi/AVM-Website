import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Truck, Building2, PackageCheck } from 'lucide-react';

const coreServices = [
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Market Authority & Presence",
    desc: "We architect powerful integration strategies for brands entering new domains, securing absolute market authority backed by our vanguard of industry experts.",
    bgImg: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <Globe className="w-6 h-6" />,
    title: "Vast Global Infrastructure",
    desc: "We harness our expansive international network to connect you with elite suppliers worldwide, guaranteeing unprecedented value across all commercial sectors.",
    bgImg: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <PackageCheck className="w-6 h-6" />,
    title: "Executive Procurement",
    desc: "We demystify the complexities of procurement by expertly handling intricate RFPs and rigorous performance specifications to supercharge your supply capabilities.",
    bgImg: "https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1000&auto=format&fit=crop"
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Flawless Global Logistics",
    desc: "Our operations harmonize purchasing and logistics through intelligent order consolidation, assuring trackable, immaculate delivery to any global destination.",
    bgImg: "/logistics_background.png"
  }
];

export default function Services() {
  return (
    <section id="services" className="py-32 bg-[#fcfaf7] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10 max-w-[1400px]">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h4 className="text-burgundy font-bold tracking-[0.2em] uppercase mb-4 text-xs">Why Choose AVM</h4>
          <h2 className="text-5xl font-serif text-[#1a1717] mb-8 font-medium tracking-tight">Our Domains of Expertise</h2>
          <div className="text-[#645e5e] font-light leading-relaxed space-y-6">
            <p className="text-xl">
              With over three decades of unbroken market leadership, AVM General Trading has cultivated an elite global network and profound operational expertise across multiple specialized domains. We do not just participate in the market—we conquer the impossible.
            </p>
            <p className="text-[17px]">
              From securing the rarest high-end industrial assets to engineering flawless global supply chains, our unparalleled industry insight empowers our corporate partners to permanently maximize their capabilities and completely dominate their respective sectors. This uncompromising standard of excellence is why the world's leading enterprises trust our expertise.
            </p>
          </div>
        </div>

        {/* Infinite Scrolling Carousel track */}
        <div className="relative w-full flex py-10 overflow-hidden mask-edges">
          <motion.div 
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              ease: "linear",
              duration: 35,
              repeat: Infinity,
            }}
            className="flex gap-8 shrink-0 pr-8 min-w-max"
          >
            {coreServices.map((service, idx) => (
              <div 
                key={idx}
                className="h-[420px] w-[340px] bg-white border border-[#e8e4db] rounded-3xl p-10 relative overflow-hidden group cursor-pointer shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(107,29,46,0.15)] hover:border-burgundy/20 transition-all duration-700 shrink-0 mx-1"
              >
                {/* Soft Image Background */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/10 z-10 group-hover:from-white/95 group-hover:via-white/85 transition-all duration-[800ms]"></div>
                  <img src={service.bgImg} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-1000 ease-out group-hover:scale-105" />
                </div>

                {/* Content Wrapper */}
                <div className="relative z-20 h-full flex flex-col justify-end">
                  
                  {/* Icon */}
                  <div className="absolute top-0 left-0 bg-[#fdfdfc] w-14 h-14 rounded-2xl flex items-center justify-center border border-[#e8e4db] text-burgundy shadow-sm group-hover:bg-burgundy group-hover:text-white transition-colors duration-500 group-hover:scale-110 group-hover:-translate-y-1 transform">
                    {React.cloneElement(service.icon, { className: "w-6 h-6 transition-colors" })}
                  </div>

                  {/* Text Reveal Block */}
                  <div className="transform translate-y-[105px] group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] pb-2">
                    <h3 className="text-[22px] font-serif text-[#1a1717] font-medium leading-snug mb-5 group-hover:text-burgundy transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="text-[#645e5e] font-sans text-[15px] leading-[1.7] opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 font-light">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
          
          <motion.div 
            animate={{ x: ["0%", "-100%"] }}
            transition={{
              ease: "linear",
              duration: 35,
              repeat: Infinity,
            }}
            className="flex gap-8 shrink-0 pr-8 min-w-max"
            aria-hidden="true"
          >
            {coreServices.map((service, idx) => (
              <div 
                key={idx}
                className="h-[420px] w-[340px] bg-white border border-[#e8e4db] rounded-3xl p-10 relative overflow-hidden group cursor-pointer shadow-[0_10px_40px_-15px_rgba(0,0,0,0.05)] hover:shadow-[0_20px_50px_-10px_rgba(107,29,46,0.15)] hover:border-burgundy/20 transition-all duration-700 shrink-0 mx-1"
              >
                {/* Soft Image Background */}
                <div className="absolute inset-0 z-0">
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-white/10 z-10 group-hover:from-white/95 group-hover:via-white/85 transition-all duration-[800ms]"></div>
                  <img src={service.bgImg} alt="" className="w-full h-full object-cover opacity-70 group-hover:opacity-100 transition-all duration-1000 ease-out group-hover:scale-105" />
                </div>

                {/* Content Wrapper */}
                <div className="relative z-20 h-full flex flex-col justify-end">
                  
                  {/* Icon */}
                  <div className="absolute top-0 left-0 bg-[#fdfdfc] w-14 h-14 rounded-2xl flex items-center justify-center border border-[#e8e4db] text-burgundy shadow-sm group-hover:bg-burgundy group-hover:text-white transition-colors duration-500 group-hover:scale-110 group-hover:-translate-y-1 transform">
                    {React.cloneElement(service.icon, { className: "w-6 h-6 transition-colors" })}
                  </div>

                  {/* Text Reveal Block */}
                  <div className="transform translate-y-[105px] group-hover:translate-y-0 transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] pb-2">
                    <h3 className="text-[22px] font-serif text-[#1a1717] font-medium leading-snug mb-5 group-hover:text-burgundy transition-colors duration-500">
                      {service.title}
                    </h3>
                    <p className="text-[#645e5e] font-sans text-[15px] leading-[1.7] opacity-0 group-hover:opacity-100 transition-opacity duration-700 delay-100 font-light">
                      {service.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
