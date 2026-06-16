"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { ShieldCheck, Trophy, Zap, Globe, Users, Target, Headphones, MapPin } from 'lucide-react';

const usps = [
  { 
    title: "Industry Expert Trainers", 
    desc: "Learn from veterans who have built products for top Fortune 500 companies.",
    icon: <Trophy size={24} />
  },
  { 
    title: "Experiential Methodology", 
    desc: "100% hands-on approach with real-world projects and industry case studies.",
    icon: <Zap size={24} />
  },
  { 
    title: "Customized Programs", 
    desc: "Frameworks tailored specifically to your organizational challenges and goals.",
    icon: <Target size={24} />
  },
  { 
    title: "Hybrid Delivery", 
    desc: "Flexible classroom, virtual, and hybrid delivery models across India.",
    icon: <Globe size={24} />
  },
  { 
    title: "Practical Simulations", 
    desc: "Engagement through immersive simulations and practical business scenarios.",
    icon: <ShieldCheck size={24} />
  },
  { 
    title: "Measurable Outcomes", 
    desc: "Track ROI through clear post-training assessments and performance metrics.",
    icon: <Users size={24} />
  },
  { 
    title: "Post-Training Support", 
    desc: "Continuous learning support and assessments to ensure skill retention.",
    icon: <Headphones size={24} />
  },
  { 
    title: "Pan-India Presence", 
    desc: "Scalable training solutions available across all major industrial hubs in India.",
    icon: <MapPin size={24} />
  }
];

export function WhyChooseUs() {
  return (
    <section id="why-us" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge className="bg-primary/10 text-primary mb-4 font-bold px-3 py-1">
            THE NS GLOBAL ADVANTAGE
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold text-[#1a2b3c] mb-6">
            Why Partner with NS Global?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            We partner with organizations to build future-ready professionals and high-performing teams through world-class development solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {usps.map((usp, idx) => (
            <div key={idx} className="p-8 rounded-2xl border border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all group">
              <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {usp.icon}
              </div>
              <h3 className="text-lg font-bold text-[#1a2b3c] mb-3">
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