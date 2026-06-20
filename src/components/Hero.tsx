"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { AuroraBackground } from './AuroraBackground';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AuroraBackground />
      
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-16 items-center z-10 px-6 pt-20">
        <div className="lg:col-span-7 text-left space-y-10">
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-md text-[#D4AF37] border border-white/10 px-5 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.3em] animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles size={14} className="animate-pulse" />
            Empowering People. Transforming Performance.
          </div>
          
          <h1 className="text-6xl md:text-7xl lg:text-[5.5rem] font-medium leading-[1] tracking-tight text-white font-serif animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
            Driving <br />
            <span className="italic text-[#D4AF37]">Business Growth.</span>
          </h1>

          <p className="text-xl text-white/60 max-w-2xl font-light leading-relaxed font-sans animate-in fade-in slide-in-from-bottom-12 duration-1000 delay-500">
            NS Global Learning Solutions delivers industry-focused corporate training programs designed to enhance employee performance, leadership effectiveness, and organizational productivity.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-8 pt-4 animate-in fade-in slide-in-from-bottom-16 duration-1000 delay-700">
            <Button asChild size="lg" className="h-16 px-12 text-base bg-[#4F46E5] hover:bg-[#4F46E5]/90 rounded-full font-bold shadow-[0_10px_30px_rgba(79,70,229,0.3)] shimmer-btn group">
              <a href="#programs">
                Explore The Catalog
                <ArrowRight className="ml-3 h-5 w-5 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
            <Button variant="ghost" size="lg" className="h-16 px-6 text-white hover:text-[#D4AF37] hover:bg-transparent transition-all font-bold flex items-center gap-4 group">
              <div className="w-14 h-14 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#D4AF37] group-hover:bg-[#D4AF37]/10 transition-all">
                <PlayCircle className="h-7 w-7" />
              </div>
              Watch Success Stories
            </Button>
          </div>
        </div>

        <div className="lg:col-span-5 relative animate-in fade-in zoom-in-95 duration-1000 delay-1000">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] border border-white/10 group">
            <Image 
              src="https://picsum.photos/seed/nshero/800/1000" 
              alt="Professional Excellence" 
              width={800} 
              height={1000} 
              className="object-cover h-[600px] grayscale-[0.2] hover:grayscale-0 transition-all duration-1000"
              data-ai-hint="luxury professional"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] via-transparent to-transparent opacity-60" />
          </div>
          
          <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-xl shadow-2xl border border-gray-100 hidden lg:block">
            <p className="text-[#D4AF37] font-bold text-3xl font-serif">500+</p>
            <p className="text-[#111827]/50 text-[10px] font-bold uppercase tracking-widest">Global Clients</p>
          </div>
        </div>
      </div>
    </section>
  );
}
