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
      <div className="max-w-7xl mx-auto relative z-10 px-4 md:px-6">
        <div className="text-center mb-12 md:mb-32 space-y-4 md:space-y-8">
          <Badge className="bg-primary/5 text-primary border-primary/10 px-4 py-1 md:px-8 md:py-2 rounded-none font-bold text-[7px] md:text-[10px] tracking-[0.4em] md:tracking-[0.5em] uppercase">
            Curated Curriculum
          </Badge>
          <h2 className="text-2xl md:text-7xl font-medium text-foreground font-serif leading-tight">
            Transforming Talent into <br className="hidden md:block" />
            <span className="italic text-secondary neon-text-green">Performance Excellence</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-10">
          {programs.map((program, idx) => {
            return (
              <div key={idx} className="luxury-card group">
                <div className="hidden md:block absolute inset-0 pointer-events-none overflow-hidden">
                  <div className="absolute top-0 left-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent -translate-x-full animate-corner-move-top" />
                  <div className="absolute top-0 right-0 h-32 w-[1px] bg-gradient-to-b from-transparent via-secondary/40 to-transparent -translate-y-full animate-corner-move-right" />
                  <div className="absolute bottom-0 right-0 w-32 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent translate-x-full animate-corner-move-bottom" />
                  <div className="absolute bottom-0 left-0 h-32 w-[1px] bg-gradient-to-b from-transparent via-secondary/40 to-transparent translate-y-full animate-corner-move-left" />
                </div>

                <div className="p-4 md:p-12 space-y-4 md:space-y-10 min-h-[220px] md:min-h-[450px] flex flex-col justify-between relative z-10">
                  <div className="space-y-3 md:space-y-8">
                    <div className="flex justify-between items-start">
                      <Badge className="bg-slate-50 text-primary border-slate-100 font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] text-[6px] md:text-[8px] px-1.5 py-0.5 md:px-4 md:py-2">
                        {program.category.split(' ')[0]}
                      </Badge>
                      <div className="flex items-center gap-1 text-[7px] md:text-[10px] font-bold text-secondary">
                        <Star size={8} className="md:size-3" fill="currentColor" />
                        4.9
                      </div>
                    </div>

                    <h3 className="text-sm md:text-3xl font-serif text-foreground group-hover:text-primary transition-colors leading-tight italic line-clamp-2 md:line-clamp-none">
                      {program.title}
                    </h3>
                    
                    <p className="hidden md:block text-sm md:text-base text-muted-foreground font-light leading-relaxed line-clamp-3">
                      {program.overview}
                    </p>
                  </div>

                  <div className="space-y-3 md:space-y-8">
                    <div className="flex items-center gap-3 md:gap-8 text-[6px] md:text-[9px] font-bold text-muted-foreground uppercase tracking-[0.1em] md:tracking-[0.3em]">
                      <span className="flex items-center gap-1 md:gap-2">
                        <Users size={8} className="md:size-3" />
                        {program.learners}
                      </span>
                      <span className="flex items-center gap-1 md:gap-2">
                        <Clock size={8} className="md:size-3" />
                        {program.duration.split(' ')[0]}W
                      </span>
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="link" className="p-0 h-auto text-muted-foreground hover:text-primary transition-all font-bold uppercase tracking-[0.2em] md:tracking-[0.4em] text-[7px] md:text-[9px] flex items-center gap-1 md:gap-4 group/btn">
                          Explore
                          <ArrowRight size={10} className="md:size-4 group-hover/btn:translate-x-1 md:group-hover/btn:translate-x-2 transition-transform" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white border-slate-100 p-6 md:p-12 text-foreground w-[95vw] md:w-full">
                        <div className="space-y-10 md:space-y-16">
                          <DialogHeader>
                            <div className="mb-4">
                              <Badge className="bg-primary/5 text-primary border-primary/10 uppercase tracking-[0.3em] text-[8px] md:text-[9px] px-3 py-1 md:px-4 md:py-1">
                                {program.category}
                              </Badge>
                            </div>
                            <DialogTitle className="text-2xl md:text-6xl font-serif text-foreground leading-tight italic">{program.title}</DialogTitle>
                            <DialogDescription className="text-sm md:text-xl font-light text-muted-foreground pt-4 md:pt-10 leading-relaxed font-serif italic border-l-2 border-secondary pl-4 md:pl-8 text-left">
                              {program.overview}
                            </DialogDescription>
                          </DialogHeader>
                          
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16">
                            <div className="space-y-6 md:space-y-10">
                              <h4 className="font-bold text-primary flex items-center gap-2 md:gap-4 uppercase tracking-[0.4em] text-[8px] md:text-[10px]">
                                <BookOpen size={14} className="md:size-4" />
                                Learning Blueprint
                              </h4>
                              <ul className="space-y-3 md:space-y-6">
                                {program.keyLearning.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2 md:gap-4 text-[10px] md:text-sm text-muted-foreground font-light">
                                    <span className="text-primary mt-1 text-[8px] md:text-xs font-bold shrink-0">0{i + 1}</span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                            
                            <div className="bg-slate-50 p-6 md:p-12 space-y-6 md:space-y-10 border border-slate-100 h-fit">
                              <h4 className="font-bold text-foreground uppercase tracking-[0.4em] text-[8px] md:text-[10px] flex items-center gap-2 md:gap-4">
                                <CheckCircle2 size={14} className="text-secondary md:size-4" />
                                Growth Outcomes
                              </h4>
                              <ul className="space-y-3 md:space-y-6">
                                {program.outcomes.map((item, i) => (
                                  <li key={i} className="flex items-start gap-2 md:gap-4 text-[10px] md:text-sm font-medium text-secondary italic font-serif">
                                    <span className="text-primary shrink-0">/</span>
                                    {item}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
