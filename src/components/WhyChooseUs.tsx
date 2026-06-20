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
            <Badge className="bg-[#4F46E5]/10 text-[#4F46E5] mb-4 font-bold px-4 py-1 uppercase tracking-[0.4em] text-[10px] rounded-none">
              The Advantage
            </Badge>
            <h2 className="text-5xl md:text-7xl font-medium text-[#111827] font-serif leading-[1.1]">
              Why Partner with <br />
              <span className="italic text-[#D4AF37]">NS Global?</span>
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-gray-500 text-xl font-light leading-relaxed font-sans max-w-xl">
              We partner with organizations to build future-ready professionals and high-performing teams through world-class development solutions that bridge the gap between potential and performance.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {usps.map((usp, idx) => (
            <div key={idx} className="space-y-8 group">
              <div className="w-16 h-16 bg-[#F9F6F1] text-[#4F46E5] flex items-center justify-center group-hover:bg-[#4F46E5] group-hover:text-white transition-all duration-500 rounded-2xl shadow-sm">
                {usp.icon}
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl font-serif text-[#111827] font-medium group-hover:text-[#D4AF37] transition-colors">
                  {usp.title}
                </h3>
                <div className="w-8 h-[1px] bg-[#D4AF37]/30 group-hover:w-full transition-all duration-500" />
                <p className="text-gray-400 text-[15px] font-light leading-relaxed">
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
