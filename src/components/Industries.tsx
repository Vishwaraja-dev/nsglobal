"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { 
  Laptop, Factory, Landmark, HeartPulse, GraduationCap, 
  ShoppingBag, Truck, Car, Bed, Phone, Home, Rocket 
} from 'lucide-react';

const industries = [
  { name: "IT & Software", icon: <Laptop size={18} /> },
  { name: "Manufacturing", icon: <Factory size={18} /> },
  { name: "FinTech & Banking", icon: <Landmark size={18} /> },
  { name: "Healthcare", icon: <HeartPulse size={18} /> },
  { name: "EdTech", icon: <GraduationCap size={18} /> },
  { name: "E-Commerce", icon: <ShoppingBag size={18} /> },
  { name: "Logistics", icon: <Truck size={18} /> },
  { name: "Automotive", icon: <Car size={18} /> },
  { name: "Hospitality", icon: <Bed size={18} /> },
  { name: "Telecom", icon: <Phone size={18} /> },
  { name: "Real Estate", icon: <Home size={18} /> },
  { name: "Startups", icon: <Rocket size={18} /> },
];

export function Industries() {
  return (
    <section id="industries" className="section-padding bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="secondary" className="bg-gray-200 text-gray-600 mb-4 font-bold px-3 py-1">
            SECTOR FOCUS
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b3c] mb-6">
            Trusted by Leaders Across Every Domain
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We deliver specialized training frameworks tailored to the unique challenges of different industries.
          </p>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {industries.map((ind, idx) => (
            <div 
              key={idx} 
              className="bg-white border border-gray-100 p-6 rounded-2xl flex flex-col items-center text-center hover:shadow-lg hover:shadow-primary/5 hover:border-primary/20 transition-all cursor-default group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/5 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                {ind.icon}
              </div>
              <span className="text-sm font-bold text-[#1a2b3c] leading-tight">
                {ind.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}