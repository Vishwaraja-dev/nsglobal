"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { 
  Laptop, Factory, Landmark, HeartPulse, GraduationCap, 
  ShoppingBag, Truck, Car, Bed, Phone, Home, Rocket,
  Cpu, Network, Globe2
} from 'lucide-react';

const industries = [
  { name: "IT & Software", icon: <Laptop size={24} />, code: "NET-01" },
  { name: "Manufacturing", icon: <Factory size={24} />, code: "IND-02" },
  { name: "FinTech & Banking", icon: <Landmark size={24} />, code: "FIN-03" },
  { name: "Healthcare", icon: <HeartPulse size={24} />, code: "MED-04" },
  { name: "EdTech", icon: <GraduationCap size={24} />, code: "EDU-05" },
  { name: "E-Commerce", icon: <ShoppingBag size={24} />, code: "RET-06" },
  { name: "Logistics", icon: <Truck size={24} />, code: "LOG-07" },
  { name: "Automotive", icon: <Car size={24} />, code: "AUT-08" },
  { name: "Hospitality", icon: <Bed size={24} />, code: "HOS-09" },
  { name: "Telecom", icon: <Phone size={24} />, code: "TEL-10" },
  { name: "Real Estate", icon: <Home size={24} />, code: "PRO-11" },
  { name: "Startups", icon: <Rocket size={24} />, code: "GRW-12" },
];

export function Industries() {
  return (
    <section id="industries" className="section-padding relative overflow-hidden">
      {/* Circuit Pattern Decoration */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] overflow-hidden">
        <svg width="100%" height="100%" className="absolute inset-0">
          <pattern id="circuit" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
            <path d="M 10 10 H 90 V 90 H 10 Z" fill="none" stroke="currentColor" strokeWidth="0.5" />
            <circle cx="10" cy="10" r="2" fill="currentColor" />
            <circle cx="90" cy="90" r="2" fill="currentColor" />
            <path d="M 50 10 V 30 M 50 70 V 90 M 10 50 H 30 M 70 50 H 90" stroke="currentColor" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#circuit)" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center mb-20 md:mb-32 space-y-8">
          <div className="inline-flex items-center gap-3 bg-white/50 backdrop-blur-xl border border-white/80 px-8 py-2 text-primary font-bold text-[10px] tracking-[0.5em] uppercase shadow-sm">
            <Globe2 size={14} className="animate-pulse" />
            Operational Spheres
          </div>
          <h2 className="text-4xl md:text-8xl font-medium text-foreground font-serif leading-tight">
            The <span className="italic text-primary neon-text-blue">Global</span> <br className="hidden md:block" />
            Architecture.
          </h2>
          <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-secondary to-transparent" />
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {industries.map((ind, idx) => (
            <div 
              key={idx} 
              className="group relative bg-white/40 backdrop-blur-xl border border-white/60 p-10 md:p-12 transition-all duration-700 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5 overflow-hidden"
            >
              {/* Futuristic Corner Brackets */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-primary/20 group-hover:border-primary group-hover:w-8 group-hover:h-8 transition-all duration-500" />
              <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-primary/20 group-hover:border-primary group-hover:w-8 group-hover:h-8 transition-all duration-500" />
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-primary/20 group-hover:border-primary group-hover:w-8 group-hover:h-8 transition-all duration-500" />
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-primary/20 group-hover:border-primary group-hover:w-8 group-hover:h-8 transition-all duration-500" />

              {/* Scanning Line Animation */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent -translate-y-full group-hover:translate-y-full transition-all duration-[1.5s] ease-in-out" />

              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-start">
                  <div className="p-4 bg-white/80 border border-white shadow-sm text-muted-foreground/40 group-hover:text-primary group-hover:scale-110 transition-all duration-700">
                    {ind.icon}
                  </div>
                  <span className="text-[9px] font-mono text-muted-foreground/30 font-bold group-hover:text-primary transition-colors tracking-widest">
                    {ind.code}
                  </span>
                </div>

                <div>
                  <h3 className="text-xl md:text-2xl font-serif text-foreground group-hover:text-primary transition-colors mb-2 italic">
                    {ind.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <div className="h-[1px] w-8 bg-slate-200 group-hover:w-16 group-hover:bg-secondary transition-all duration-500" />
                    <span className="text-[8px] font-bold text-muted-foreground uppercase tracking-[0.3em] opacity-0 group-hover:opacity-100 transition-opacity">
                      Active Node
                    </span>
                  </div>
                </div>
              </div>

              {/* Data Decoration */}
              <div className="absolute -bottom-4 -right-4 opacity-5 group-hover:opacity-10 transition-opacity">
                <Cpu size={120} strokeWidth={0.5} />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 p-12 bg-white/60 backdrop-blur-2xl border border-white/80 text-center space-y-6 max-w-4xl mx-auto">
          <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.6em]">Infrastructure Status</p>
          <h4 className="text-2xl md:text-4xl font-serif italic text-foreground leading-relaxed">
            "Across every sector, we deploy <span className="text-primary underline decoration-secondary/30 underline-offset-8">intellectual capital</span> to architect industrial mastery."
          </h4>
        </div>
      </div>
    </section>
  );
}
