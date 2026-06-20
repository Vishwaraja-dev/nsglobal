"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Trophy, Zap, Globe, Users, Target, Headphones, MapPin } from 'lucide-react';

const usps = [
  { 
    title: "Industry Expert Trainers", 
    desc: "Learn from veterans who have built products for top Fortune 500 companies.",
    icon: <Trophy size={28} />
  },
  { 
    title: "Experiential Methodology", 
    desc: "100% hands-on approach with real-world projects and industry case studies.",
    icon: <Zap size={28} />
  },
  { 
    title: "Customized Programs", 
    desc: "Frameworks tailored specifically to your organizational challenges and goals.",
    icon: <Target size={28} />
  },
  { 
    title: "Hybrid Delivery", 
    desc: "Flexible classroom, virtual, and hybrid delivery models across India.",
    icon: <Globe size={28} />
  },
  { 
    title: "Practical Simulations", 
    desc: "Engagement through immersive simulations and practical business scenarios.",
    icon: <ShieldCheck size={28} />
  },
  { 
    title: "Measurable Outcomes", 
    desc: "Track ROI through clear post-training assessments and performance metrics.",
    icon: <Users size={28} />
  },
  { 
    title: "Post-Training Support", 
    desc: "Continuous learning support and assessments to ensure skill retention.",
    icon: <Headphones size={28} />
  },
  { 
    title: "Pan-India Presence", 
    desc: "Scalable training solutions available across all major industrial hubs in India.",
    icon: <MapPin size={28} />
  }
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32 items-center">
          <div className="lg:col-span-6 space-y-10">
            <Badge className="bg-primary/10 text-primary border-primary/20 px-8 py-2 rounded-none font-bold text-[10px] tracking-[0.5em] uppercase">
              The Advantage
            </Badge>
            <h2 className="text-5xl md:text-7xl font-medium text-foreground font-serif leading-tight">
              Why Partner with <br />
              <span className="italic text-secondary">NS Global?</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-muted-foreground text-xl font-light leading-relaxed font-sans max-w-xl italic border-l-2 border-primary pl-8">
              We partner with organizations to build future-ready professionals and high-performing teams through world-class development solutions.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {usps.map((usp, idx) => (
            <div key={idx} className="space-y-10 group p-10 bg-white border border-slate-100 hover:border-secondary transition-all duration-700 shadow-sm">
              <div className="w-16 h-16 bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500 rounded-none">
                {usp.icon}
              </div>
              <div className="space-y-6">
                <h3 className="text-2xl font-serif text-foreground group-hover:text-primary transition-colors">
                  {usp.title}
                </h3>
                <p className="text-muted-foreground text-[14px] font-light leading-relaxed">
                  {usp.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}