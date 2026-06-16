
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Briefcase, MapPin, ArrowRight } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6">
      <div className="max-w-6xl w-full text-center z-10">
        <Badge variant="outline" className="font-code text-accent border-accent/30 mb-6 tracking-widest px-4 py-1">
          NS GLOBAL LEARNING SOLUTIONS
        </Badge>
        
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-headline font-bold leading-tight mb-8">
          <span className="gold-gradient-text">Empowering People.</span><br />
          <span className="gold-gradient-text">Transforming Performance.</span><br />
          <span className="gold-gradient-text">Driving Growth.</span>
        </h1>

        <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto mb-12 font-light leading-relaxed">
          Industry-focused corporate training that builds leaders, empowers teams, and delivers measurable results across India.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-20">
          <Button size="lg" className="h-14 px-8 text-lg bg-gradient-to-r from-[#C026D3] to-[#5B2D9E] hover:scale-105 transition-all shadow-[0_0_20px_rgba(192,38,211,0.4)] border-none font-semibold group">
            Explore Our Programs
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button variant="outline" size="lg" className="h-14 px-8 text-lg border-white/20 text-white hover:bg-white/5 transition-all">
            Contact Us
          </Button>
        </div>

        {/* Floating Stat Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {[
            { icon: <GraduationCap className="text-accent" />, label: "10+ Programs", sub: "Comprehensive Training" },
            { icon: <Briefcase className="text-[#3B82F6]" />, label: "12+ Industries", sub: "Sector Specific" },
            { icon: <MapPin className="text-[#C026D3]" />, label: "Pan-India", sub: "Seamless Delivery" },
          ].map((stat, idx) => (
            <div key={idx} className="glass-panel p-6 flex items-center gap-4 hover:translate-y-[-6px] transition-transform duration-300 group">
              <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors shadow-[0_0_15px_rgba(255,255,255,0.05)]">
                {stat.icon}
              </div>
              <div className="text-left">
                <div className="text-xl font-bold text-white">{stat.label}</div>
                <div className="text-xs font-code text-white/50 uppercase tracking-wider">{stat.sub}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
