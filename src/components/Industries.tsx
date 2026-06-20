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
    <section id="industries" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 md:mb-32 space-y-6 md:space-y-8">
          <Badge className="bg-slate-100 text-muted-foreground border-slate-200 px-6 py-1.5 md:px-8 md:py-2 rounded-none font-bold text-[8px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] uppercase">
            Global Sectors
          </Badge>
          <h2 className="text-3xl md:text-7xl font-medium text-foreground font-serif leading-tight">
            Trusted by Leaders <br className="hidden md:block" />
            <span className="italic text-primary">Across Every Domain</span>
          </h2>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-px bg-slate-200 border border-slate-200 shadow-sm overflow-hidden">
          {industries.map((ind, idx) => (
            <div 
              key={idx} 
              className="bg-white p-8 md:p-14 flex flex-col items-center text-center hover:bg-slate-50 transition-all duration-500 cursor-default group"
            >
              <div className="w-10 h-10 md:w-16 md:h-16 text-muted-foreground/30 flex items-center justify-center mb-6 md:mb-10 group-hover:text-primary group-hover:scale-110 transition-all duration-700">
                {ind.icon}
              </div>
              <span className="text-[8px] md:text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] md:tracking-[0.3em] group-hover:text-primary transition-colors leading-tight">
                {ind.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}