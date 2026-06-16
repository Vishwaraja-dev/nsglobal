
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { 
  Laptop, Factory, Landmark, HeartPulse, GraduationCap, 
  ShoppingBag, Truck, Car, Bed, Phone, Home, Rocket 
} from 'lucide-react';

const industries = [
  { name: "IT", icon: <Laptop size={14} /> },
  { name: "Manufacturing", icon: <Factory size={14} /> },
  { name: "Banking & Finance", icon: <Landmark size={14} /> },
  { name: "Healthcare", icon: <HeartPulse size={14} /> },
  { name: "Education & EdTech", icon: <GraduationCap size={14} /> },
  { name: "Retail & E-Commerce", icon: <ShoppingBag size={14} /> },
  { name: "Logistics", icon: <Truck size={14} /> },
  { name: "Automotive", icon: <Car size={14} /> },
  { name: "Hospitality", icon: <Bed size={14} /> },
  { name: "Telecom", icon: <Phone size={14} /> },
  { name: "Real Estate", icon: <Home size={14} /> },
  { name: "MSMEs & Startups", icon: <Rocket size={14} /> },
];

export function Industries() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="max-w-5xl mx-auto text-center">
        <Badge variant="outline" className="font-code text-accent border-accent/30 mb-8 tracking-widest uppercase">
          Specialized Expertise
        </Badge>
        <h2 className="text-4xl md:text-5xl font-headline font-bold gold-gradient-text mb-12">
          Industries We Serve
        </h2>
        
        <div className="flex flex-wrap justify-center gap-4">
          {industries.map((ind, idx) => (
            <div 
              key={idx} 
              className="glass-panel px-6 py-4 flex items-center gap-3 hover:bg-white/10 hover:border-accent/40 transition-all cursor-default group"
            >
              <div className="text-accent group-hover:scale-110 transition-transform">
                {ind.icon}
              </div>
              <span className="text-sm font-medium text-white/90 font-code tracking-wider uppercase">
                {ind.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
