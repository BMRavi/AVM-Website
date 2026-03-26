import React from 'react';
import { motion } from 'framer-motion';

const perfumeBrands = [
  { name: "Versace", img: "https://luxeport.ae/wp-content/uploads/2023/08/VERSACE-X-BURJ-KHALIFA-1024x427.jpg" },
  { name: "Atkinsons", img: "https://luxeport.ae/wp-content/uploads/2026/01/Atkinson-MSD-Banner.jpg" },
  { name: "Michael Kors", img: "https://luxeport.ae/wp-content/uploads/2025/11/agency_51_MICHAEL_KORS_ABSOLU_1000x650_ME.jpg" },
  { name: "Moschino", img: "https://luxeport.ae/wp-content/uploads/2023/09/agency_MS_W_1000x650.jpg" },
  { name: "Missoni", img: "https://luxeport.ae/wp-content/uploads/2024/08/agency_MP_ME_1000x650.jpg" },
  { name: "Dsquared2", img: "https://luxeport.ae/wp-content/uploads/2025/11/agency_52_DSQ2_ICON_1000x650.jpg" },
  { name: "Trussardi", img: "https://luxeport.ae/wp-content/uploads/2023/09/Brand-Page-Banner-TRU-RR_1000x650-px.jpg" },
  { name: "Baldessarini", img: "https://luxeport.ae/wp-content/uploads/2023/09/Baldessarini-Brand-Page-Banner-091423_V2_Urgent_Luxe_Port_Online_BrandPageBanner_1000x650px_v2.jpg" }
];

const bentoProducts = [
  { 
    name: "Automotive Spares", 
    desc: "Elite OEM and aftermarket components.",
    img: "/auto_spares_clean.png",
    span: "col-span-1 md:col-span-2 row-span-2 h-[400px] md:h-[600px]" // Large main block
  },
  { 
    name: "Heavy Equipment", 
    desc: "Uncompromising logistics & mining machinery.",
    img: "/heavy_equipment.png",
    span: "col-span-1 md:col-span-2 row-span-1 h-[250px] md:h-[285px]" // Horizontal wide block
  },
  { 
    name: "Electronic Hardware", 
    desc: "State-of-the-art enterprise networking systems.",
    img: "/electronics_clean.png",
    span: "col-span-1 md:col-span-1 row-span-1 h-[250px] md:h-[285px]" // Standard box
  },
  { 
    name: "Solar & Batteries", 
    desc: "Next-generation sustainable energy grids.",
    img: "/solar_clean.png",
    span: "col-span-1 md:col-span-1 row-span-1 h-[250px] md:h-[285px]" // Standard box
  }
];

export default function Products() {
  return (
    <section id="products" className="py-32 bg-[#fdfdfc] relative">
      <div className="container mx-auto px-4 lg:px-12 max-w-[1400px]">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h4 className="text-burgundy font-bold tracking-[0.2em] uppercase mb-4 text-xs">The AVM Portfolio</h4>
            <h2 className="text-5xl md:text-7xl font-serif text-[#1a1717] mb-8 font-medium tracking-tight">Exclusive Commodities</h2>
            <p className="text-xl text-[#645e5e] leading-relaxed font-light">
              Bridging the gap between robust industrial infrastructure and the pinnacle of high-end luxury, our hand-selected catalog is designed to fulfill the most demanding, multi-continental corporate requisites.
            </p>
          </motion.div>
        </div>

        {/* Bento Box Layout for General Merchandise */}
        <div className="mb-32">
          <h3 className="text-3xl lg:text-4xl font-serif text-[#1a1717] mb-12 flex items-center">
            <span className="w-12 h-[1px] bg-burgundy mr-6"></span>
            Industrial & Commercial Trading
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-auto">
            {bentoProducts.map((p, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className={`${p.span} rounded-3xl overflow-hidden shadow-sm group relative border border-[#e8e4db]`}
              >
                <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />
                <img 
                  src={p.img} 
                  alt={p.name} 
                  className="w-full h-full object-cover transform duration-[1.5s] ease-out will-change-transform group-hover:scale-110" 
                />
                <div className="absolute inset-x-0 bottom-0 z-20 p-8 pb-10">
                   <h4 className="text-[#f7f4ec] font-serif text-3xl mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{p.name}</h4>
                   <p className="text-[#f7f4ec]/80 font-sans tracking-wide text-sm opacity-0 transform translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100">{p.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Professional Sports Division */}
        <div className="mb-32">
          <h3 className="text-3xl lg:text-4xl font-serif text-[#1a1717] mb-12 flex items-center">
            <span className="w-12 h-[1px] bg-burgundy mr-6"></span>
            Professional Sports Division
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)] group relative border border-[#e8e4db] h-[300px] md:h-[400px]"
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />
              <img 
                src="https://flexpro.ae/wp-content/uploads/2025/07/best-seller-rackets.jpg" 
                alt="Elite Badminton Racquets" 
                className="w-full h-full object-cover transform duration-[1.5s] ease-out will-change-transform group-hover:scale-110 bg-white" 
              />
              <div className="absolute inset-x-0 bottom-0 z-20 p-8 pb-10">
                 <h4 className="text-[#f7f4ec] font-serif text-3xl mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Elite Racquets</h4>
                 <p className="text-[#f7f4ec]/80 font-sans tracking-wide text-sm opacity-0 transform translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100">Official Middle East distributor for Flexpro high-performance badminton racquets.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="rounded-3xl overflow-hidden shadow-[0_10px_40px_-15px_rgba(0,0,0,0.15)] group relative border border-[#e8e4db] h-[300px] md:h-[400px]"
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70" />
              <img 
                src="https://flexpro.ae/wp-content/uploads/2025/07/best-seller-shuttlecock.jpg" 
                alt="Tournament Shuttlecocks" 
                className="w-full h-full object-cover transform duration-[1.5s] ease-out will-change-transform group-hover:scale-110 bg-white" 
              />
              <div className="absolute inset-x-0 bottom-0 z-20 p-8 pb-10">
                 <h4 className="text-[#f7f4ec] font-serif text-3xl mb-3 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">Tournament Accessories</h4>
                 <p className="text-[#f7f4ec]/80 font-sans tracking-wide text-sm opacity-0 transform translate-y-8 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 delay-100">Premium tournament-grade shuttlecocks and accessories distributed globally.</p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Ultra-Luxury Perfumes Division */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="bg-white p-12 lg:p-20 rounded-[40px] shadow-[0_30px_60px_rgba(26,23,23,0.03)] border border-[#e8e4db]"
        >
          <div className="text-center mb-16">
            <span className="uppercase tracking-[0.2em] text-xs text-burgundy font-bold mb-4 block">Exclusive Licensing</span>
            <h3 className="text-5xl md:text-6xl font-serif text-[#1a1717] mb-6">
              Sovereign Perfume Division
            </h3>
            <p className="text-[#645e5e] max-w-3xl mx-auto text-xl leading-relaxed font-light">
              We orchestrate an immaculate fulfillment ecosystem, channeling the world's most sought-after Italian and global designer fragrances across elite markets with magnificent exclusivity.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {perfumeBrands.map((brand, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8, scale: 1.02 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="bg-white relative overflow-hidden border border-[#e8e4db] rounded-2xl h-[220px] hover:border-transparent hover:shadow-[0_20px_40px_rgba(0,0,0,0.12)] transition-all cursor-pointer group block"
              >
                <div className="absolute inset-0 z-0">
                   <div className="absolute inset-0 bg-white/85 group-hover:bg-transparent transition-colors duration-700 z-10"></div>
                   <div className="absolute inset-0 bg-gradient-to-t from-[#1a1717]/90 via-[#1a1717]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 z-10"></div>
                   <img src={brand.img} alt={brand.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out" />
                </div>
                <h5 className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-1/2 group-hover:bottom-5 group-hover:left-6 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] z-20 font-serif text-xl md:text-[22px] tracking-wide text-[#1a1717] group-hover:text-[#f7f4ec] font-medium whitespace-nowrap">
                  {brand.name}
                </h5>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
