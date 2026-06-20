
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-5xl w-full z-10 px-6 text-center">
        <div className="space-y-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md text-[#D4AF37] border border-white/10 px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.5em] animate-in fade-in slide-in-from-bottom-4 duration-1000 shadow-2xl">
            <Sparkles size={14} className="animate-pulse" />
            Empowering People. Transforming Performance.
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-medium leading-[1] tracking-tighter text-white font-serif animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Driving <br />
            <span className="italic text-[#D4AF37] neon-text-gold">Business Growth.</span>
          </h1>

          <p className="text-xl md:text-2xl text-white/50 max-w-3xl font-light leading-relaxed font-sans animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            NS Global Learning Solutions delivers industry-focused corporate training programs designed to architect high-performing teams and future-ready leaders.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-10 pt-8 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-700">
            <Button asChild size="lg" className="h-20 px-16 text-base bg-[#4F46E5] hover:bg-[#4F46E5]/90 rounded-full font-bold shadow-[0_20px_50px_rgba(79,70,229,0.4)] shimmer-btn group uppercase tracking-[0.2em]">
              <a href="#programs">
                Explore The Catalog
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
            <a href="#why-us" className="text-white/40 hover:text-[#D4AF37] transition-all font-bold uppercase tracking-[0.4em] text-[10px] group flex items-center gap-4">
              Our Methodology
              <div className="w-12 h-[1px] bg-white/10 group-hover:w-20 group-hover:bg-[#D4AF37] transition-all" />
            </a>
          </div>
        </div>

        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/5 pt-20 animate-in fade-in duration-1000 delay-1000">
          {[
            { label: "Impact Partners", value: "500+" },
            { label: "Success Rate", value: "98%" },
            { label: "Global Reach", value: "24/7" },
            { label: "Elite Mentors", value: "150+" }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <p className="text-[#D4AF37] font-bold text-5xl font-serif mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</p>
              <p className="text-white/20 text-[9px] font-bold uppercase tracking-[0.4em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
