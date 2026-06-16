"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Star, Users, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const programs = [
  { 
    title: "Sales Excellence", 
    category: "Sales",
    rating: 4.8,
    learners: "2.4k",
    duration: "12 Weeks",
    areas: ["Lead Gen", "Closing"],
    image: "https://picsum.photos/seed/sales1/400/250"
  },
  { 
    title: "Executive Leadership", 
    category: "Management",
    rating: 4.9,
    learners: "1.2k",
    duration: "8 Weeks",
    areas: ["Strategy", "Coaching"],
    image: "https://picsum.photos/seed/lead1/400/250"
  },
  { 
    title: "Business Communication", 
    category: "Soft Skills",
    rating: 4.7,
    learners: "3.5k",
    duration: "4 Weeks",
    areas: ["Writing", "Etiquette"],
    image: "https://picsum.photos/seed/comm1/400/250"
  },
  { 
    title: "Customer Success", 
    category: "Support",
    rating: 4.6,
    learners: "1.8k",
    duration: "6 Weeks",
    areas: ["Retention", "Empathy"],
    image: "https://picsum.photos/seed/cust1/400/250"
  },
  { 
    title: "AI for Business", 
    category: "Digital",
    rating: 4.9,
    learners: "5.1k",
    duration: "10 Weeks",
    areas: ["GenAI", "Automation"],
    image: "https://picsum.photos/seed/ai1/400/250"
  },
  { 
    title: "Productivity Mastery", 
    category: "Operations",
    rating: 4.5,
    learners: "2.2k",
    duration: "3 Weeks",
    areas: ["Agile", "Time Mgmt"],
    image: "https://picsum.photos/seed/prod1/400/250"
  }
];

export function Programs() {
  return (
    <section className="section-padding bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 mb-4 rounded-md font-bold px-3 py-1">
              OUR CATALOG
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b3c] mb-4">
              Explore Our Top-Rated Training Programs
            </h2>
            <p className="text-gray-500 text-lg">
              Carefully curated learning paths to build high-performing teams and individuals.
            </p>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 font-bold px-8">
            View All Courses
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <div key={idx} className="guvi-card group">
              <div className="relative h-48 w-full overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <Badge className="absolute top-4 left-4 bg-white/90 text-[#1a2b3c] backdrop-blur shadow-sm border-none font-bold">
                  {program.category}
                </Badge>
              </div>
              
              <div className="p-6">
                <div className="flex items-center gap-4 text-xs font-bold text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-yellow-400" />
                    {program.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {program.learners} Learners
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {program.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#1a2b3c] mb-4 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {program.areas.map((area, i) => (
                    <span key={i} className="text-[10px] font-bold uppercase tracking-wider text-gray-400 bg-gray-100 px-2 py-1 rounded">
                      {area}
                    </span>
                  ))}
                </div>

                <Button className="w-full bg-white border border-primary/20 text-[#1a2b3c] hover:bg-primary hover:text-white transition-all font-bold group">
                  Explore Details
                  <ArrowRight size={16} className="ml-2 opacity-0 group-hover:opacity-100 transition-all translate-x-[-4px] group-hover:translate-x-0" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}