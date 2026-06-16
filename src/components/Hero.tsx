"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Briefcase, MapPin, ArrowRight, PlayCircle } from 'lucide-react';
import Image from 'next/image';

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center pt-32 pb-16 px-6 overflow-hidden">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <div className="text-left animate-in fade-in slide-in-from-left-8 duration-700">
          <Badge className="bg-primary/10 text-primary border-none mb-6 px-4 py-1 text-sm font-semibold">
            India's Leading Corporate Training Platform
          </Badge>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-[1.15] mb-6 text-[#1a2b3c]">
            Learn. Practice. <br />
            <span className="text-primary underline decoration-primary/20">Succeed</span> in your Career.
          </h1>

          <p className="text-lg md:text-xl text-gray-600 max-w-xl mb-10 font-medium leading-relaxed">
            NS Global brings you the most comprehensive and industry-relevant training programs to help you stay ahead in the competitive corporate world.
          </p>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-12">
            <Button size="lg" className="h-14 px-8 text-lg bg-primary hover:bg-primary/90 rounded-lg font-bold shadow-lg shadow-primary/20 group">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button variant="ghost" size="lg" className="h-14 px-6 text-lg text-gray-700 hover:text-primary transition-all font-semibold flex items-center gap-2">
              <PlayCircle className="h-6 w-6 text-primary" />
              Watch Success Stories
            </Button>
          </div>

          <div className="flex items-center gap-6 text-sm font-medium text-gray-500">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
              <span>500+ Corporate Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>10k+ Certified Learners</span>
            </div>
          </div>
        </div>

        <div className="relative hidden lg:block animate-in fade-in slide-in-from-right-8 duration-700">
          <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
            <Image 
              src="https://picsum.photos/seed/nshero/800/600" 
              alt="Professional Training" 
              width={800} 
              height={600} 
              className="object-cover"
              data-ai-hint="corporate learning"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
          
          {/* Decorative elements */}
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/10 rounded-full -z-10" />
          <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-primary/5 rounded-full -z-10" />
          
          <div className="absolute top-1/2 -left-8 bg-white p-4 rounded-xl shadow-xl flex items-center gap-3 animate-bounce">
            <div className="bg-green-100 p-2 rounded-lg text-primary">
              <GraduationCap size={24} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">New Program</p>
              <p className="text-sm font-bold">Generative AI Mastery</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}