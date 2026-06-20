"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { 
  Laptop, Factory, Landmark, HeartPulse, GraduationCap, 
  ShoppingBag, Truck, Car, Bed, Phone, Home, Rocket 
} from 'lucide-react';

const industries = [
  { name: "IT & Software", icon: <Laptop size={20} /> },
  { name: "Manufacturing", icon: <Factory size={20} /> },
  { name: "FinTech & Banking", icon: <Landmark size={20} /> },
  { name: "Healthcare", icon: <HeartPulse size={20} /> },
  { name: "EdTech", icon: <GraduationCap size={20} /> },
  { name: "E-Commerce", icon: <ShoppingBag size={20} /> },
  { name: "Logistics", icon: <Truck size={20} /> },
  { name: "Automotive", icon: <Car size={20} /> },
  { name: "Hospitality", icon: <Bed size={20} /> },
  { name: "Telecom", icon: <Phone size={20} /> },
  { name: "Real Estate", icon: <Home size={20} /> },
  { name: "Startups", icon: <Rocket size={20} /> },
];

export function Industries() {
  return (
    <section id="industries" className="section-padding bg-[#F9F6F1]">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <Badge variant="outline" className="text-gray-400 border-gray-200 mb-8 font-bold px-6 py-2 rounded-none uppercase tracking-[0.5em] text-[10px]">
            Sectors We Empower
          </Badge>
          <h2 className="text-5xl md:text-7xl font-medium text-[#111827] mb-10 font-serif leading-tight">
            Trusted by Leaders <br />
            <span className="italic text-[#D4AF37]">Across Every Domain</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-xl font-light font-sans italic">
            Tailored excellence for global industries.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-px bg-gray-200 border border-gray-200">
          {industries.map((ind, idx) => (
            <div 
              key={idx} 
              className="bg-[#F9F6F1] p-12 flex flex-col items-center text-center hover:bg-white transition-all duration-500 cursor-default group"
            >
              <div className="w-16 h-16 text-gray-300 flex items-center justify-center mb-8 group-hover:text-[#4F46E5] group-hover:scale-110 transition-all duration-500">
                {ind.icon}
              </div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-[0.3em] group-hover:text-[#111827] transition-colors leading-tight">
                {ind.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
