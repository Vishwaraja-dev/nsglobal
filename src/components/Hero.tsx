"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      <div className="max-w-6xl w-full z-10 px-6 text-center">
        <div className="space-y-8 md:space-y-12 flex flex-col items-center">
          <div className="inline-flex items-center gap-3 bg-white border border-slate-100 text-secondary px-6 py-2 md:px-8 md:py-3 rounded-full text-[9px] md:text-[10px] font-bold uppercase tracking-[0.4em] md:tracking-[0.5em] animate-in fade-in slide-in-from-bottom-4 duration-1000 shadow-sm">
            <Sparkles size={14} className="animate-pulse" />
            Empowering People. Transforming Performance.
          </div>
          
          <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-medium leading-[1.1] md:leading-[1] tracking-tighter text-foreground font-serif animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Driving <br className="hidden sm:block" />
            <span className="italic text-primary neon-text-blue">Business Growth.</span>
          </h1>

          <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl font-light leading-relaxed font-sans animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            NS Global Learning Solutions delivers industry-focused corporate training programs designed to architect high-performing teams and future-ready leaders.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-6 md:gap-10 pt-4 md:pt-8 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-700">
            <Button asChild size="lg" className="h-16 md:h-20 px-10 md:px-16 text-sm md:text-base bg-primary hover:bg-primary/90 rounded-full font-bold shadow-xl shadow-primary/20 shimmer-btn group uppercase tracking-[0.2em] w-full sm:w-auto">
              <a href="#programs">
                Explore The Catalog
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
            <a href="#why-us" className="text-muted-foreground hover:text-primary transition-all font-bold uppercase tracking-[0.4em] text-[9px] md:text-[10px] group flex items-center gap-4 py-4 md:py-0">
              Our Methodology
              <div className="hidden sm:block w-12 h-[1px] bg-slate-200 group-hover:w-20 group-hover:bg-primary transition-all" />
            </a>
          </div>
        </div>

        <div className="mt-20 md:mt-32 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 border-t border-slate-100 pt-16 md:pt-20 animate-in fade-in duration-1000 delay-1000">
          {[
            { label: "Impact Partners", value: "500+" },
            { label: "Success Rate", value: "98%" },
            { label: "Global Reach", value: "24/7" },
            { label: "Elite Mentors", value: "150+" }
          ].map((stat, i) => (
            <div key={i} className="text-center group">
              <p className="text-primary font-bold text-3xl md:text-5xl font-serif mb-2 group-hover:scale-110 transition-transform duration-500">{stat.value}</p>
              <p className="text-muted-foreground text-[8px] md:text-[9px] font-bold uppercase tracking-[0.3em] md:tracking-[0.4em]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}