import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Printer, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 max-w-[1400px]">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h4 className="text-burgundy font-bold tracking-[0.2em] uppercase mb-4 text-xs">Reach Out</h4>
            <h2 className="text-5xl font-serif text-[#1a1717] mb-6 font-medium tracking-tight">Contact Our Headquarters</h2>
            <p className="text-xl text-[#645e5e] font-light leading-relaxed">
              Connect with our executive team to explore elite procurement, ultra-luxury distribution, and unparalleled global trading partnerships.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 max-w-6xl mx-auto">
          
          {/* Contact Details */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-10"
          >
            <div>
              <h3 className="text-3xl font-serif text-[#1a1717] mb-8 border-b border-[#e8e4db] pb-6">Global Offices</h3>
              
              <div className="space-y-8">
                <div className="flex items-start group">
                  <div className="bg-[#fcfaf7] w-12 h-12 rounded-xl flex items-center justify-center border border-[#e8e4db] mr-5 text-burgundy group-hover:bg-burgundy group-hover:text-white transition-colors duration-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#1a1717] mb-1 tracking-wide text-sm uppercase">Headquarters</h5>
                    <p className="text-[#645e5e] font-light leading-relaxed mt-2">
                      AVM GENERAL TRADING L.L.C.<br />
                      P.O. Box 113337<br />
                      Office #807, The Citadel Tower<br />
                      Business Bay, Dubai, U.A.E.
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-[#fcfaf7] w-12 h-12 rounded-xl flex items-center justify-center border border-[#e8e4db] mr-5 text-burgundy group-hover:bg-burgundy group-hover:text-white transition-colors duration-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#1a1717] mb-1 tracking-wide text-sm uppercase">Direct Lines</h5>
                    <p className="text-[#645e5e] font-light leading-relaxed mt-2">
                      Tel: +971 4 4572210<br />
                      Tel: +971 4 4572213
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-[#fcfaf7] w-12 h-12 rounded-xl flex items-center justify-center border border-[#e8e4db] mr-5 text-burgundy group-hover:bg-burgundy group-hover:text-white transition-colors duration-500 shrink-0">
                    <Printer className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#1a1717] mb-1 tracking-wide text-sm uppercase">Facsimile</h5>
                    <p className="text-[#645e5e] font-light leading-relaxed mt-2">
                      Fax: +971 4 4572214
                    </p>
                  </div>
                </div>

                <div className="flex items-start group">
                  <div className="bg-[#fcfaf7] w-12 h-12 rounded-xl flex items-center justify-center border border-[#e8e4db] mr-5 text-burgundy group-hover:bg-burgundy group-hover:text-white transition-colors duration-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h5 className="font-bold text-[#1a1717] mb-1 tracking-wide text-sm uppercase">Electronic Mail</h5>
                    <p className="text-[#645e5e] font-light leading-relaxed mt-2">
                      <a href="mailto:sales@avmtrading.com" className="hover:text-burgundy transition-colors block">sales@avmtrading.com</a>
                      <a href="mailto:admin@avmtrading.com" className="hover:text-burgundy transition-colors block mt-1">admin@avmtrading.com</a>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="bg-[#fcfaf7] p-8 md:p-12 rounded-3xl border border-[#e8e4db] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] h-full flex flex-col justify-center">
              <h3 className="text-2xl font-serif text-[#1a1717] mb-8 font-medium">Send an Inquiry</h3>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest uppercase text-[#938a8a] pl-1">Full Name</label>
                    <input type="text" className="w-full bg-white border border-[#e8e4db] px-5 py-4 rounded-xl focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy transition-all text-[#1a1717] placeholder-gray-400" placeholder="John Doe" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold tracking-widest uppercase text-[#938a8a] pl-1">Email Address</label>
                    <input type="email" className="w-full bg-white border border-[#e8e4db] px-5 py-4 rounded-xl focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy transition-all text-[#1a1717] placeholder-gray-400" placeholder="john@company.com" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-[#938a8a] pl-1">Subject</label>
                  <input type="text" className="w-full bg-white border border-[#e8e4db] px-5 py-4 rounded-xl focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy transition-all text-[#1a1717] placeholder-gray-400" placeholder="Partnership Inquiry" />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold tracking-widest uppercase text-[#938a8a] pl-1">Message</label>
                  <textarea rows="5" className="w-full bg-white border border-[#e8e4db] px-5 py-4 rounded-xl focus:outline-none focus:border-burgundy focus:ring-1 focus:ring-burgundy transition-all text-[#1a1717] placeholder-gray-400 resize-none" placeholder="We are interested in discussing..."></textarea>
                </div>

                <div className="pt-2">
                  <button type="submit" className="bg-burgundy text-white px-10 py-5 rounded-xl font-bold tracking-[0.2em] uppercase text-xs hover:bg-[#521623] hover:shadow-xl hover:shadow-burgundy/20 transition-all flex items-center justify-center w-full md:w-auto group">
                    Submit Inquiry
                    <Send className="w-4 h-4 ml-3 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </button>
                </div>
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
