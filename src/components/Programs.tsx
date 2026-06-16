
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2 } from 'lucide-react';

const programs = [
  { 
    title: "Sales Training Excellence", 
    emoji: "🎯", 
    color: "accent",
    areas: ["Lead Generation", "Closing Techniques", "Key Account Management"],
    outcomes: ["Higher Conversions", "Stronger Relationships"]
  },
  { 
    title: "Business Communication Skills", 
    emoji: "💬", 
    color: "teal",
    areas: ["Professional Etiquette", "Conflict Resolution", "Business Writing"],
    outcomes: ["Better Coordination", "Enhanced Professionalism"]
  },
  { 
    title: "Leadership Development Program", 
    emoji: "🚀", 
    color: "violet",
    areas: ["Strategic Thinking", "Coaching & Mentoring", "Performance Management"],
    outcomes: ["Future-Ready Leaders", "Strong Team Cohesion"]
  },
  { 
    title: "Customer Service Excellence", 
    emoji: "⭐", 
    color: "accent",
    areas: ["Experience Management", "Service Recovery", "Loyalty Building"],
    outcomes: ["Higher CSAT", "Improved Retention"]
  },
  { 
    title: "Negotiation Skills Mastery", 
    emoji: "🤝", 
    color: "teal",
    areas: ["Win-Win Frameworks", "Stakeholder Management", "Strategic Bargaining"],
    outcomes: ["Better Business Deals", "Increased Profitability"]
  },
  { 
    title: "Presentation Skills Excellence", 
    emoji: "🎤", 
    color: "violet",
    areas: ["Storytelling", "Slide Design", "Executive Confidence"],
    outcomes: ["Stronger Influence", "Audience Engagement"]
  },
  { 
    title: "Emotional Intelligence at Workplace", 
    emoji: "🧠", 
    color: "accent",
    areas: ["Self-Awareness", "Empathy Development", "Stress Management"],
    outcomes: ["Better Wellbeing", "Conflict Reduction"]
  },
  { 
    title: "Team Building & Collaboration", 
    emoji: "👥", 
    color: "teal",
    areas: ["Trust Building", "Accountability", "Diversity & Inclusion"],
    outcomes: ["Seamless Workflow", "Productive Teams"]
  },
  { 
    title: "Time Management & Productivity", 
    emoji: "⏱️", 
    color: "violet",
    areas: ["Prioritization", "Delegation Skills", "Managing Distractions"],
    outcomes: ["Optimized Efficiency", "Reduced Burnout"]
  },
  { 
    title: "AI & Digital Skills Awareness", 
    emoji: "🤖", 
    color: "accent",
    areas: ["Generative AI", "Digital Transformation", "Responsible AI"],
    outcomes: ["Future Readiness", "Enhanced Productivity"]
  }
];

export function Programs() {
  return (
    <section className="py-24 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="font-code text-accent border-accent/30 mb-4 tracking-widest uppercase">
            Our Training Programs
          </Badge>
          <h2 className="text-4xl md:text-6xl font-headline font-bold gold-gradient-text mb-6">
            Future-Ready Learning Solutions
          </h2>
          <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
            Comprehensive programs designed to transform individuals into high-performing professionals and leaders.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map((program, idx) => (
            <div 
              key={idx} 
              className="glass-panel p-8 group hover:translate-y-[-6px] transition-all duration-300 relative overflow-hidden"
              style={{
                boxShadow: `0 8px 32px rgba(0,0,0,0.4), 0 0 0 rgba(var(--${program.color}), 0.1)`
              }}
            >
              {/* Subtle hover glow accent */}
              <div className={`absolute -top-10 -right-10 w-32 h-32 blur-[60px] opacity-0 group-hover:opacity-20 transition-opacity bg-${program.color === 'accent' ? 'accent' : program.color === 'teal' ? '[#06B6D4]' : '[#C026D3]'}`} />

              <div className="text-5xl mb-6">{program.emoji}</div>
              <h3 className="text-2xl font-headline font-bold text-white mb-4 group-hover:gold-gradient-text transition-all">
                {program.title}
              </h3>
              
              <div className="space-y-3 mb-8">
                {program.areas.map((area, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs font-code text-accent/80 tracking-wide uppercase">
                    <div className="w-1 h-1 rounded-full bg-accent" />
                    {area}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 pt-6 border-t border-white/10">
                {program.outcomes.map((outcome, i) => (
                  <Badge key={i} variant="secondary" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/20 text-[10px] font-medium py-0.5 px-2">
                    <CheckCircle2 className="w-3 h-3 mr-1 inline" />
                    {outcome}
                  </Badge>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
