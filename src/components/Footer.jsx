import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-burgundy text-[#f7f4ec]/80 py-6 font-sans">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-b border-[#f7f4ec]/10 pb-5 mb-4">
          
          <div className="space-y-2">
            <h2 className="text-xl md:text-2xl font-serif font-bold text-[#f7f4ec] tracking-wide">
              AVM GENERAL TRADING
            </h2>
            <p className="leading-relaxed text-sm pr-4">
              Setting the absolute global standard for premium trade. We represent the ultimate synergy of vast international distribution and uncompromising product quality across the Middle East and beyond.
            </p>
          </div>

          <div>
             <h3 className="text-lg font-serif text-[#f7f4ec] mb-2">Quick Links</h3>
             <ul className="space-y-1 text-sm font-medium">
               <li><a href="#home" className="hover:text-white transition">Home</a></li>
               <li><a href="#about-us" className="hover:text-white transition">About Us</a></li>
               <li><a href="#services" className="hover:text-white transition">Services</a></li>
               <li><a href="#products" className="hover:text-white transition">Product Range</a></li>
             </ul>
          </div>

          <div>
             <h3 className="text-lg font-serif text-[#f7f4ec] mb-2">Contact Information</h3>
             <ul className="space-y-2 text-sm">
               <li className="flex items-start gap-2">
                 <MapPin className="text-[#f7f4ec]/50 shrink-0 w-4 h-4 mt-0.5" />
                 <span>Deira, Dubai, United Arab Emirates</span>
               </li>
               <li className="flex items-center gap-2">
                 <Phone className="text-[#f7f4ec]/50 shrink-0 w-4 h-4" />
                 <span>+971 4 228 4200</span>
               </li>
               <li className="flex items-center gap-2">
                 <Mail className="text-[#f7f4ec]/50 shrink-0 w-4 h-4" />
                 <span>info@avmgeneraltrading.com</span>
               </li>
             </ul>
          </div>
          
        </div>
        
        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-[#f7f4ec]/40 tracking-wide">
          <p>Copyright &copy; {new Date().getFullYear()} AVM GENERAL TRADING LLC. All rights reserved.</p>
          <p className="mt-1 md:mt-0">Built for Premium Trading</p>
        </div>
      </div>
    </footer>
  );
}
