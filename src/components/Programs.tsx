
"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Star, Users, Clock, ArrowRight, BookOpen, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import imagesData from '@/app/lib/placeholder-images.json';

const getImageUrl = (id: string) => {
  const image = imagesData.placeholderImages.find(img => img.id === id);
  return {
    url: image?.imageUrl || "https://placehold.co/800x600?text=NS+Global",
    hint: image?.imageHint || "corporate training"
  };
};

const programs = [
  { 
    id: "sales-training",
    title: "Sales Training Excellence", 
    category: "Strategic Sales",
    overview: "Equip your sales teams with modern selling techniques, customer-centric approaches, and proven strategies to increase conversions.",
    learners: "2.4k",
    duration: "12 Weeks",
    keyLearning: ["Understanding Modern Sales Processes", "Prospecting and Lead Generation", "Consultative Selling Techniques", "Handling Customer Objections", "Sales Psychology & Buyer Behavior", "Closing Techniques", "Key Account Management", "Relationship Building", "Cross-Selling & Up-Selling Strategies", "Sales Performance Improvement"],
    outcomes: ["Increased Sales Conversion Rates", "Improved Customer Relationships", "Higher Revenue Generation", "Stronger Negotiation Capabilities"]
  },
  { 
    id: "business-comm",
    title: "Business Communication Skills", 
    category: "Professional Mastery",
    overview: "Develop effective workplace communication skills that enhance collaboration, professionalism, and business impact.",
    learners: "3.5k",
    duration: "4 Weeks",
    keyLearning: ["Verbal & Non-Verbal Communication", "Professional Email Writing", "Workplace Etiquette", "Active Listening Skills", "Business Writing Techniques", "Cross-Cultural Communication", "Conflict Resolution", "Influencing and Persuasion Skills", "Professional Networking"],
    outcomes: ["Improved Workplace Collaboration", "Enhanced Professional Presence", "Better Team Coordination", "Stronger Client Communication"]
  },
  { 
    id: "leadership",
    title: "Leadership Development Program", 
    category: "Executive Leadership",
    overview: "Build future-ready leaders capable of managing teams, driving innovation, and achieving organizational goals.",
    learners: "1.2k",
    duration: "8 Weeks",
    keyLearning: ["Leadership Mindset", "Situational Leadership", "Strategic Thinking", "Decision Making", "Coaching & Mentoring", "Employee Engagement", "Change Management", "Performance Management", "Building High-Performing Teams", "Leadership Communication"],
    outcomes: ["Strong Leadership Capabilities", "Better Team Performance", "Improved Employee Retention", "Enhanced Organizational Growth"]
  },
  { 
    id: "customer-service",
    title: "Customer Service Excellence", 
    category: "Service Mastery",
    overview: "Create exceptional customer experiences through service excellence and customer-centric thinking.",
    learners: "1.8k",
    duration: "6 Weeks",
    keyLearning: ["Customer Experience Management", "Service Excellence Principles", "Handling Difficult Customers", "Complaint Resolution Techniques", "Customer Relationship Management", "Service Recovery Strategies", "Building Customer Loyalty", "Professional Telephone Etiquette", "Emotional Management During Service"],
    outcomes: ["Higher Customer Satisfaction", "Improved Customer Retention", "Enhanced Brand Reputation", "Better Service Quality"]
  },
  { 
    id: "negotiation",
    title: "Negotiation Skills Mastery", 
    category: "Business Strategy",
    overview: "Master the art of influencing outcomes and creating win-win business relationships.",
    learners: "1.5k",
    duration: "5 Weeks",
    keyLearning: ["Fundamentals of Negotiation", "Negotiation Styles", "Preparation & Planning", "Influencing Techniques", "Conflict Resolution", "Strategic Bargaining", "Contract Negotiations", "Stakeholder Management", "Business Negotiation Frameworks"],
    outcomes: ["Better Business Agreements", "Stronger Stakeholder Relationships", "Increased Business Profitability", "Enhanced Decision-Making Skills"]
  },
  { 
    id: "presentation",
    title: "Presentation Skills Excellence", 
    category: "Influence",
    overview: "Develop confidence and impact while delivering presentations, business proposals, and public speeches.",
    learners: "2.1k",
    duration: "4 Weeks",
    keyLearning: ["Presentation Planning", "Audience Analysis", "Storytelling Techniques", "Slide Design Principles", "Public Speaking Skills", "Handling Questions Effectively", "Virtual Presentation Skills", "Executive Presentation Techniques", "Stage Presence & Confidence Building"],
    outcomes: ["Increased Presentation Confidence", "Improved Audience Engagement", "Stronger Business Influence", "Professional Communication Excellence"]
  },
  { 
    id: "emotional-intelligence",
    title: "Emotional Intelligence at Workplace", 
    category: "Human Centric",
    overview: "Strengthen self-awareness, interpersonal effectiveness, and workplace relationships through emotional intelligence.",
    learners: "2.8k",
    duration: "6 Weeks",
    keyLearning: ["Self-Awareness", "Self-Regulation", "Empathy Development", "Relationship Management", "Stress Management", "Workplace Resilience", "Emotional Agility", "Conflict Management", "Positive Workplace Culture"],
    outcomes: ["Better Workplace Relationships", "Improved Employee Well-Being", "Reduced Workplace Conflicts", "Enhanced Leadership Effectiveness"]
  },
  { 
    id: "team-building",
    title: "Team Building & Collaboration", 
    category: "Culture",
    overview: "Create high-performing teams that work together effectively to achieve organizational goals.",
    learners: "3.2k",
    duration: "4 Weeks",
    keyLearning: ["Team Dynamics", "Collaboration Skills", "Trust Building", "Conflict Resolution", "Accountability Culture", "Workplace Diversity", "Team Communication", "Problem Solving Techniques", "Building High-Performance Teams"],
    outcomes: ["Stronger Team Cohesion", "Increased Productivity", "Improved Employee Engagement", "Better Cross-Functional Collaboration"]
  },
  { 
    id: "time-management",
    title: "Time Management & Productivity", 
    category: "Efficiency",
    overview: "Help employees maximize productivity through effective time utilization and prioritization techniques.",
    learners: "2.5k",
    duration: "3 Weeks",
    keyLearning: ["Productivity Mindset", "Goal Setting", "Prioritization Frameworks", "Planning & Scheduling", "Managing Distractions", "Delegation Skills", "Workplace Efficiency", "Work-Life Balance", "Personal Effectiveness"],
    outcomes: ["Improved Productivity", "Better Task Management", "Reduced Stress Levels", "Enhanced Performance"]
  },
  { 
    id: "ai-skills",
    title: "AI & Digital Skills Awareness", 
    category: "Future Tech",
    overview: "Prepare employees and leaders for the future of work through AI literacy and digital transformation awareness.",
    learners: "5.1k",
    duration: "10 Weeks",
    keyLearning: ["Introduction to Artificial Intelligence", "Generative AI Applications", "ChatGPT & AI Tools for Business", "AI in Sales & Marketing", "AI in HR & Recruitment", "AI Productivity Tools", "Digital Transformation Fundamentals", "Data-Driven Decision Making", "Responsible AI Usage", "Future Skills for 2030"],
    outcomes: ["Increased Digital Readiness", "Enhanced Productivity", "AI Adoption Awareness", "Future-Ready Workforce"]
  }
];

export function Programs() {
  return (
    <section id="programs" className="section-padding relative">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-32 space-y-8">
          <Badge className="bg-[#D4AF37]/10 text-[#D4AF37] border-[#D4AF37]/20 px-8 py-2 rounded-none font-bold text-[10px] tracking-[0.5em] uppercase">
            Curated Curriculum
          </Badge>
          <h2 className="text-5xl md:text-7xl font-medium text-white font-serif leading-tight">
            Transforming Talent into <br />
            <span className="italic text-[#D4AF37] neon-text-gold">Performance Excellence</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {programs.map((program, idx) => {
            const imageData = getImageUrl(program.id);
            return (
              <div key={idx} className="luxury-card group">
                <div className="relative h-[320px] w-full overflow-hidden">
                  <img 
                    src={imageData.url} 
                    alt={program.title} 
                    data-ai-hint={imageData.hint}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.5] group-hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1E] to-transparent opacity-80" />
                  <Badge className="absolute top-6 right-6 bg-white/10 backdrop-blur-md text-white border-white/20 font-bold uppercase tracking-[0.2em] text-[9px] px-3 py-1">
                    {program.category}
                  </Badge>
                </div>
                
                <div className="p-10 space-y-8">
                  <div className="flex items-center gap-6 text-[10px] font-bold text-white/40 uppercase tracking-[0.2em]">
                    <span className="flex items-center gap-2">
                      <Star size={12} className="text-[#D4AF37] fill-[#D4AF37]" />
                      4.9
                    </span>
                    <span className="flex items-center gap-2">
                      <Users size={12} />
                      {program.learners}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock size={12} />
                      {program.duration}
                    </span>
                  </div>

                  <h3 className="text-2xl font-serif text-white group-hover:text-[#D4AF37] transition-colors leading-snug">
                    {program.title}
                  </h3>
                  
                  <p className="text-sm text-white/40 font-light leading-relaxed line-clamp-2">
                    {program.overview}
                  </p>

                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="link" className="p-0 text-white/60 hover:text-white transition-all font-bold uppercase tracking-[0.3em] text-[10px] flex items-center gap-4 group/btn">
                        Explore Curriculum
                        <ArrowRight size={14} className="group-hover/btn:translate-x-2 transition-transform" />
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-[#0A0F1E] border-white/10 p-0 text-white">
                      <div className="grid grid-cols-1 md:grid-cols-2">
                        <div className="relative h-full hidden md:block">
                          <img 
                            src={imageData.url} 
                            data-ai-hint={imageData.hint}
                            className="h-full w-full object-cover grayscale-[0.5]" 
                            alt={program.title} 
                          />
                          <div className="absolute inset-0 bg-[#0A0F1E]/60" />
                        </div>
                        <div className="p-12 space-y-12">
                          <DialogHeader>
                            <DialogTitle className="text-4xl font-serif text-white leading-tight">{program.title}</DialogTitle>
                            <DialogDescription className="text-lg font-light text-white/50 pt-6 leading-relaxed italic font-serif">
                              {program.overview}
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="space-y-12">
                            <div>
                              <h4 className="font-bold text-[#D4AF37] mb-8 flex items-center gap-3 uppercase tracking-[0.3em] text-[10px]">
                                <BookOpen size={16} />
                                Syllabus Architecture
                              </h4>
                              <ul className="grid grid-cols-1 gap-5">
                                {program.keyLearning.map((item, i) => (
                                  <li key={i} className="flex items-start gap-4 text-sm text-white/40 font-light group/item">
                                    <div className="mt-2 w-1.5 h-1.5 rounded-full bg-primary/40 group-hover/item:bg-primary transition-colors" />
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div className="bg-white/5 p-10 space-y-8 border border-white/5">
                              <h4 className="font-bold text-[#D4AF37] uppercase tracking-[0.3em] text-[10px] flex items-center gap-3">
                                <CheckCircle2 size={16} />
                                Measurable Impact
                              </h4>
                              <ul className="space-y-4">
                                {program.outcomes.map((item, i) => (
                                  <li key={i} className="flex items-start gap-3 text-sm font-medium text-white/70 italic font-serif">
                                    <span className="text-[#4F46E5]">→</span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
