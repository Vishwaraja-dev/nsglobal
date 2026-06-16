"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Check, ShieldCheck, Trophy, Zap, Globe } from 'lucide-react';

const usps = [
  { 
    title: "Expert Mentors", 
    desc: "Learn from veterans who have built products for top Fortune 500 companies.",
    icon: <Trophy size={24} />
  },
  { 
    title: "Practical Learning", 
    desc: "100% hands-on approach with real-world projects and industry case studies.",
    icon: <Zap size={24} />
  },
  { 
    title: "Global Recognition", 
    desc: "Get certificates that are recognized and valued by top employers worldwide.",
    icon: <Globe size={24} />
  },
  { 
    title: "Lifetime Support", 
    desc: "Exclusive access to our alumni network and career counseling for life.",
    icon: <ShieldCheck size={24} />
  }
];

export function WhyChooseUs() {
  return (
    <section className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-primary/10 text-primary mb-4 font-bold px-3 py-1">
            THE NS GLOBAL EDGE
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1a2b3c] mb-6">
            Why Learners Choose NS Global
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We don't just teach skills; we transform careers through a outcome-focused pedagogy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((usp, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {usp.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1a2b3c] mb-3">
                {usp.title}
              </h3>
              <p className="text-gray-500 text-sm leading-relaxed">
                {usp.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}