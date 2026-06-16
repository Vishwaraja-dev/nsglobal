
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Check } from 'lucide-react';

const usps = [
  "Industry Expert Trainers",
  "Customized Programs",
  "Classroom/Virtual/Hybrid",
  "Experiential Learning",
  "Case Studies & Simulations",
  "Measurable Outcomes",
  "Post-Training Support",
  "Training Across India"
];

export function WhyChooseUs() {
  return (
    <section className="py-24 px-6 bg-black/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="font-code text-accent border-accent/30 mb-4 tracking-widest uppercase">
            The NS Global Advantage
          </Badge>
          <h2 className="text-4xl md:text-5xl font-headline font-bold gold-gradient-text mb-8">
            Why Choose NS Global?
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg font-light leading-relaxed">
            We partner with organizations to build high-performing teams through world-class learning and development solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {usps.map((usp, idx) => (
            <div key={idx} className="glass-panel p-6 flex flex-col items-center text-center group hover:border-accent/50 transition-all">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-6 shadow-[0_0_15px_rgba(6,182,212,0.2)] group-hover:bg-accent/20 transition-colors">
                <Check className="text-accent h-6 w-6" />
              </div>
              <h3 className="text-lg font-bold text-white group-hover:text-accent transition-colors">
                {usp}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
