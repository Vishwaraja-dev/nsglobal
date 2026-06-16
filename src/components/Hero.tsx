"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, ArrowRight, PlayCircle, Sparkles } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex flex-col items-center justify-center pt-24 pb-16 px-6 overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center z-10">
        <div className="text-left space-y-8 animate-in fade-in slide-in-from-left-10 duration-1000">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-full text-sm font-bold shadow-sm backdrop-blur-sm">
            <Sparkles size={16} className="animate-pulse" />
            Empowering People. Transforming Performance.
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.05] tracking-tight text-[#1a2b3c]">
            Driving <span className="guvi-gradient-text">Business Growth</span> through Excellence.
          </h1>

          <p className="text-xl text-gray-500 max-w-xl font-medium leading-relaxed">
            NS Global Learning Solutions delivers industry-focused corporate training designed to enhance leadership, productivity, and organizational impact.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <Button asChild size="lg" className="h-16 px-10 text-xl bg-primary hover:bg-primary/90 rounded-2xl font-bold shadow-2xl shadow-primary/30 group transition-all hover:scale-105 active:scale-95">
              <a href="#programs">
                Explore Programs
                <ArrowRight className="ml-2 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </a>
            </Button>
            <Button variant="ghost" size="lg" className="h-16 px-6 text-lg text-gray-600 hover:text-primary transition-all font-bold flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <PlayCircle className="h-6 w-6" />
              </div>
              Watch Success Stories
            </Button>
          </div>

          <div className="flex flex-wrap items-center gap-8 text-sm font-bold text-gray-400 uppercase tracking-widest pt-4">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
              <span>500+ Corporate Clients</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping animation-delay-2000" />
              <span>10k+ Certified Learners</span>
            </div>
          </div>
        </div>

        <div className="relative animate-in fade-in slide-in-from-right-10 duration-1000 delay-300">
          <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)] border-[12px] border-white/50 backdrop-blur-md">
            <Image 
              src="https://picsum.photos/seed/nshero/800/600" 
              alt="Professional Training" 
              width={800} 
              height={600} 
              className="object-cover hover:scale-110 transition-transform duration-1000"
              data-ai-hint="corporate learning"
            />
          </div>
          
          {/* Floating Element */}
          <div className="absolute -top-8 -right-8 bg-white/90 backdrop-blur-xl p-6 rounded-[2rem] shadow-2xl flex items-center gap-4 animate-aurora-slow border border-gray-100">
            <div className="bg-primary/20 p-4 rounded-2xl text-primary">
              <GraduationCap size={32} />
            </div>
            <div>
              <p className="text-xs font-black text-primary uppercase tracking-tighter">New Program</p>
              <p className="text-lg font-bold text-[#1a2b3c]">AI Literacy 2.0</p>
            </div>
          </div>

          {/* Background Decorative Rings */}
          <div className="absolute -inset-10 border border-primary/10 rounded-full -z-10 animate-pulse" />
          <div className="absolute -inset-20 border border-primary/5 rounded-full -z-10 animate-aurora-slow" />
        </div>
      </div>
    </section>
  );
}
