"use client";

import React from 'react';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Star, Users, Clock, ArrowRight, BookOpen } from 'lucide-react';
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
    title: "Sales Training Excellence", 
    category: "Strategic Sales",
    overview: "Equip your sales teams with modern selling techniques, customer-centric approaches, and proven strategies to increase conversions.",
    learners: "2.4k",
    duration: "12 Weeks",
    image: "https://picsum.photos/seed/sales1/800/600",
    keyLearning: ["Understanding Modern Sales Processes", "Prospecting and Lead Generation", "Consultative Selling Techniques", "Handling Customer Objections", "Sales Psychology & Buyer Behavior", "Closing Techniques", "Key Account Management", "Relationship Building", "Cross-Selling & Up-Selling Strategies", "Sales Performance Improvement"],
    outcomes: ["Increased Sales Conversion Rates", "Improved Customer Relationships", "Higher Revenue Generation", "Stronger Negotiation Capabilities"]
  },
  { 
    title: "Business Communication Skills", 
    category: "Professional Mastery",
    overview: "Develop effective workplace communication skills that enhance collaboration, professionalism, and business impact.",
    learners: "3.5k",
    duration: "4 Weeks",
    image: "https://picsum.photos/seed/comm1/800/600",
    keyLearning: ["Verbal & Non-Verbal Communication", "Professional Email Writing", "Workplace Etiquette", "Active Listening Skills", "Business Writing Techniques", "Cross-Cultural Communication", "Conflict Resolution", "Influencing and Persuasion Skills", "Professional Networking"],
    outcomes: ["Improved Workplace Collaboration", "Enhanced Professional Presence", "Better Team Coordination", "Stronger Client Communication"]
  },
  { 
    title: "Leadership Development Program", 
    category: "Executive Leadership",
    overview: "Build future-ready leaders capable of managing teams, driving innovation, and achieving organizational goals.",
    learners: "1.2k",
    duration: "8 Weeks",
    image: "https://picsum.photos/seed/lead1/800/600",
    keyLearning: ["Leadership Mindset", "Situational Leadership", "Strategic Thinking", "Decision Making", "Coaching & Mentoring", "Employee Engagement", "Change Management", "Performance Management", "Building High-Performing Teams", "Leadership Communication"],
    outcomes: ["Strong Leadership Capabilities", "Better Team Performance", "Improved Employee Retention", "Enhanced Organizational Growth"]
  },
  { 
    title: "Customer Service Excellence", 
    category: "Service Mastery",
    overview: "Create exceptional customer experiences through service excellence and customer-centric thinking.",
    learners: "1.8k",
    duration: "6 Weeks",
    image: "https://picsum.photos/seed/cust1/800/600",
    keyLearning: ["Customer Experience Management", "Service Excellence Principles", "Handling Difficult Customers", "Complaint Resolution Techniques", "Customer Relationship Management", "Service Recovery Strategies", "Building Customer Loyalty", "Professional Telephone Etiquette", "Emotional Management During Service"],
    outcomes: ["Higher Customer Satisfaction", "Improved Customer Retention", "Enhanced Brand Reputation", "Better Service Quality"]
  },
  { 
    title: "Negotiation Skills Mastery", 
    category: "Business Strategy",
    overview: "Master the art of influencing outcomes and creating win-win business relationships.",
    learners: "1.5k",
    duration: "5 Weeks",
    image: "https://picsum.photos/seed/neg1/800/600",
    keyLearning: ["Fundamentals of Negotiation", "Negotiation Styles", "Preparation & Planning", "Influencing Techniques", "Conflict Resolution", "Strategic Bargaining", "Contract Negotiations", "Stakeholder Management", "Business Negotiation Frameworks"],
    outcomes: ["Better Business Agreements", "Stronger Stakeholder Relationships", "Increased Business Profitability", "Enhanced Decision-Making Skills"]
  },
  { 
    title: "Presentation Skills Excellence", 
    category: "Influence",
    overview: "Develop confidence and impact while delivering presentations, business proposals, and public speeches.",
    learners: "2.1k",
    duration: "4 Weeks",
    image: "https://picsum.photos/seed/pres1/800/600",
    keyLearning: ["Presentation Planning", "Audience Analysis", "Storytelling Techniques", "Slide Design Principles", "Public Speaking Skills", "Handling Questions Effectively", "Virtual Presentation Skills", "Executive Presentation Techniques", "Stage Presence & Confidence Building"],
    outcomes: ["Increased Presentation Confidence", "Improved Audience Engagement", "Stronger Business Influence", "Professional Communication Excellence"]
  },
  { 
    title: "Emotional Intelligence at Workplace", 
    category: "Human Centric",
    overview: "Strengthen self-awareness, interpersonal effectiveness, and workplace relationships through emotional intelligence.",
    learners: "2.8k",
    duration: "6 Weeks",
    image: "https://picsum.photos/seed/ei1/800/600",
    keyLearning: ["Self-Awareness", "Self-Regulation", "Empathy Development", "Relationship Management", "Stress Management", "Workplace Resilience", "Emotional Agility", "Conflict Management", "Positive Workplace Culture"],
    outcomes: ["Better Workplace Relationships", "Improved Employee Well-Being", "Reduced Workplace Conflicts", "Enhanced Leadership Effectiveness"]
  },
  { 
    title: "Team Building & Collaboration", 
    category: "Culture",
    overview: "Create high-performing teams that work together effectively to achieve organizational goals.",
    learners: "3.2k",
    duration: "4 Weeks",
    image: "https://picsum.photos/seed/team1/800/600",
    keyLearning: ["Team Dynamics", "Collaboration Skills", "Trust Building", "Conflict Resolution", "Accountability Culture", "Workplace Diversity", "Team Communication", "Problem Solving Techniques", "Building High-Performance Teams"],
    outcomes: ["Stronger Team Cohesion", "Increased Productivity", "Improved Employee Engagement", "Better Cross-Functional Collaboration"]
  },
  { 
    title: "Time Management & Productivity", 
    category: "Efficiency",
    overview: "Help employees maximize productivity through effective time utilization and prioritization techniques.",
    learners: "2.5k",
    duration: "3 Weeks",
    image: "https://picsum.photos/seed/time1/800/600",
    keyLearning: ["Productivity Mindset", "Goal Setting", "Prioritization Frameworks", "Planning & Scheduling", "Managing Distractions", "Delegation Skills", "Workplace Efficiency", "Work-Life Balance", "Personal Effectiveness"],
    outcomes: ["Improved Productivity", "Better Task Management", "Reduced Stress Levels", "Enhanced Performance"]
  },
  { 
    title: "AI & Digital Skills Awareness", 
    category: "Future Tech",
    overview: "Prepare employees and leaders for the future of work through AI literacy and digital transformation awareness.",
    learners: "5.1k",
    duration: "10 Weeks",
    image: "https://picsum.photos/seed/ai1/800/600",
    keyLearning: ["Introduction to Artificial Intelligence", "Generative AI Applications", "ChatGPT & AI Tools for Business", "AI in Sales & Marketing", "AI in HR & Recruitment", "AI Productivity Tools", "Digital Transformation Fundamentals", "Data-Driven Decision Making", "Responsible AI Usage", "Future Skills for 2030"],
    outcomes: ["Increased Digital Readiness", "Enhanced Productivity", "AI Adoption Awareness", "Future-Ready Workforce"]
  }
];

export function Programs() {
  return (
    <section id="programs" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-end">
          <div className="lg:col-span-8">
            <Badge variant="outline" className="text-[#D4AF37] border-[#D4AF37]/30 bg-[#D4AF37]/5 mb-6 rounded-none font-bold px-4 py-1 uppercase tracking-[0.4em] text-[10px]">
              The Portfolio
            </Badge>
            <h2 className="text-5xl md:text-6xl font-medium text-[#111827] mb-8 font-serif leading-tight">
              Transforming Talent into <br />
              <span className="italic text-[#D4AF37]">Performance Excellence</span>
            </h2>
            <p className="text-gray-500 text-xl font-light max-w-2xl leading-relaxed font-sans">
              Our curated programs are designed for organizations that demand the highest standards of professional development.
            </p>
          </div>
          <div className="lg:col-span-4 lg:text-right">
            <Button variant="outline" className="border-[#D4AF37] text-[#D4AF37] hover:bg-[#D4AF37] hover:text-white font-bold rounded-full px-10 h-14 transition-all uppercase tracking-widest text-[11px]">
              Download The Catalog
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {programs.map((program, idx) => (
            <div key={idx} className="luxury-card group bg-white border border-[#F9F6F1]">
              <div className="relative h-[300px] w-full overflow-hidden">
                <img 
                  src={program.image} 
                  alt={program.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[0.3] group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/0 transition-all duration-500" />
                <Badge className="absolute top-6 left-6 bg-white/90 text-[#111827] backdrop-blur shadow-xl border-none font-bold uppercase tracking-[0.2em] text-[9px] px-3 py-1">
                  {program.category}
                </Badge>
              </div>
              
              <div className="p-10">
                <div className="flex items-center gap-6 text-[10px] font-bold text-gray-400 mb-6 uppercase tracking-widest">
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

                <h3 className="text-2xl font-medium text-[#111827] mb-5 font-serif group-hover:text-[#4F46E5] transition-colors leading-snug">
                  {program.title}
                </h3>
                
                <p className="text-sm text-gray-400 font-light leading-relaxed mb-10 line-clamp-3">
                  {program.overview}
                </p>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="link" className="p-0 text-[#111827] hover:text-[#4F46E5] transition-all font-bold uppercase tracking-[0.2em] text-[11px] flex items-center gap-4 group/btn">
                      Explore Curriculum
                      <ArrowRight size={16} className="group-hover/btn:translate-x-2 transition-transform" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-white rounded-none border-none p-0">
                    <div className="grid grid-cols-1 md:grid-cols-2">
                      <div className="relative h-full hidden md:block">
                        <img src={program.image} className="h-full object-cover" alt="" />
                        <div className="absolute inset-0 bg-[#0A0F1E]/40" />
                      </div>
                      <div className="p-12 space-y-10">
                        <DialogHeader>
                          <DialogTitle className="text-4xl font-serif text-[#111827] leading-tight">{program.title}</DialogTitle>
                          <DialogDescription className="text-lg font-light text-gray-500 pt-4 leading-relaxed italic font-serif">
                            {program.overview}
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="space-y-10">
                          <div>
                            <h4 className="font-bold text-[#111827] mb-6 flex items-center gap-3 uppercase tracking-widest text-[11px]">
                              <BookOpen className="text-[#D4AF37]" size={16} />
                              Curriculum Modules
                            </h4>
                            <ul className="grid grid-cols-1 gap-4">
                              {program.keyLearning.map((item, i) => (
                                <li key={i} className="flex items-start gap-4 text-sm text-gray-500 font-light group">
                                  <div className="mt-1.5 w-1 h-1 bg-[#D4AF37] transition-all group-hover:w-4" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="bg-[#F9F6F1] p-10 space-y-6">
                            <h4 className="font-bold text-[#D4AF37] uppercase tracking-widest text-[11px] flex items-center gap-3">
                              <CheckCircle2 size={16} />
                              Learning Outcomes
                            </h4>
                            <ul className="space-y-4">
                              {program.outcomes.map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm font-medium text-[#111827] italic font-serif">
                                  <span className="text-[#4F46E5]">●</span>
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
          ))}
        </div>
      </div>
    </section>
  );
}
