"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-5xl w-full z-10 px-6 text-center">
        <div className="space-y-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-3 bg-white/50 backdrop-blur-md text-secondary border border-slate-200 px-8 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.5em] animate-in fade-in slide-in-from-bottom-4 duration-1000 shadow-sm">
            <Sparkles size={14} className="animate-pulse" />
            Empowering People. Transforming Performance.
          </div>
          
          <h1 className="text-6xl md:text-8xl lg:text-9xl font-medium leading-[1] tracking-tighter text-foreground font-serif animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Driving <br />
            <span className="italic text-secondary neon-text-green">Business Growth.</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl font-light leading-relaxed font-sans animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            NS Global Learning Solutions delivers industry-focused corporate training programs designed to architect high-performing teams and future-ready leaders.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-10 pt-8 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-700">
            <Button asChild size="lg" className="h-20 px-16 text-base bg-primary hover:bg-primary/90 rounded-full font-bold shadow-xl shadow-primary/20 shimmer-btn group uppercase tracking-[0.2em]">
              <a href="#programs">
                Explore The Catalog
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
            <a href="#why-us" className="text-muted-foreground hover:text-primary transition-all font-bold uppercase tracking-[0.4em] text-[10px] group flex items-center gap-4">
              Our Methodology
              <div className="w-12 h-[1px] bg-slate-200 group-hover:w-20 group-hover:bg-primary transition-all" />
            </a>
          </div>
        </div>

        <div className="mt-32 grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-slate-200 pt-20 animate-in fade-in duration-1000 delay-1000">
          {[
            { label: "Impact Partners", value: "500+" },
            { label: "Success Rate", value: "98%" },
            { label: "Global Reach", value: "24/7" },
            { label: "Elite Mentors", value: "150+" }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <p className="text-primary font-bold text-5xl font-serif mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</p>
              <p className="text-muted-foreground text-[9px] font-bold uppercase tracking-[0.4em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}