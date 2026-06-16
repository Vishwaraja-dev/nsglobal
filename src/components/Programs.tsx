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
    category: "Sales",
    overview: "Equip your sales teams with modern selling techniques, customer-centric approaches, and proven strategies to increase conversions.",
    learners: "2.4k",
    duration: "12 Weeks",
    image: "https://picsum.photos/seed/sales1/400/250",
    keyLearning: ["Prospecting & Lead Gen", "Consultative Selling", "Handling Objections", "Closing Techniques", "Key Account Management"],
    outcomes: ["Increased Conversion Rates", "Improved Customer Relationships", "Higher Revenue Generation"]
  },
  { 
    title: "Business Communication", 
    category: "Soft Skills",
    overview: "Develop effective workplace communication skills that enhance collaboration, professionalism, and business impact.",
    learners: "3.5k",
    duration: "4 Weeks",
    image: "https://picsum.photos/seed/comm1/400/250",
    keyLearning: ["Verbal & Non-Verbal", "Professional Email Writing", "Active Listening", "Conflict Resolution", "Influencing Skills"],
    outcomes: ["Improved Collaboration", "Enhanced Professional Presence", "Better Team Coordination"]
  },
  { 
    title: "Leadership Development", 
    category: "Management",
    overview: "Build future-ready leaders capable of managing teams, driving innovation, and achieving organizational goals.",
    learners: "1.2k",
    duration: "8 Weeks",
    image: "https://picsum.photos/seed/lead1/400/250",
    keyLearning: ["Leadership Mindset", "Situational Leadership", "Strategic Thinking", "Decision Making", "Building Teams"],
    outcomes: ["Strong Leadership Capabilities", "Better Team Performance", "Improved Employee Retention"]
  },
  { 
    title: "Customer Service Excellence", 
    category: "Service",
    overview: "Create exceptional customer experiences through service excellence and customer-centric thinking.",
    learners: "1.8k",
    duration: "6 Weeks",
    image: "https://picsum.photos/seed/cust1/400/250",
    keyLearning: ["CX Management", "Handling Difficult Customers", "Complaint Resolution", "Building Loyalty", "Emotional Management"],
    outcomes: ["Higher Customer Satisfaction", "Improved Retention", "Enhanced Brand Reputation"]
  },
  { 
    title: "Negotiation Skills Mastery", 
    category: "Business",
    overview: "Master the art of influencing outcomes and creating win-win business relationships.",
    learners: "1.5k",
    duration: "5 Weeks",
    image: "https://picsum.photos/seed/neg1/400/250",
    keyLearning: ["Negotiation Styles", "Influencing Techniques", "Strategic Bargaining", "Contract Negotiations", "Stakeholder Management"],
    outcomes: ["Better Business Agreements", "Stronger Relationships", "Increased Profitability"]
  },
  { 
    title: "Presentation Skills", 
    category: "Communication",
    overview: "Develop confidence and impact while delivering presentations, business proposals, and public speeches.",
    learners: "2.1k",
    duration: "4 Weeks",
    image: "https://picsum.photos/seed/pres1/400/250",
    keyLearning: ["Storytelling Techniques", "Slide Design Principles", "Public Speaking", "Virtual Presentations", "Stage Presence"],
    outcomes: ["Increased Confidence", "Improved Engagement", "Professional Excellence"]
  },
  { 
    title: "Emotional Intelligence", 
    category: "Wellness",
    overview: "Strengthen self-awareness, interpersonal effectiveness, and workplace relationships through emotional intelligence.",
    learners: "2.8k",
    duration: "6 Weeks",
    image: "https://picsum.photos/seed/ei1/400/250",
    keyLearning: ["Self-Awareness", "Stress Management", "Workplace Resilience", "Emotional Agility", "Positive Culture"],
    outcomes: ["Better Relationships", "Improved Well-Being", "Reduced Conflicts"]
  },
  { 
    title: "Team Building", 
    category: "Culture",
    overview: "Create high-performing teams that work together effectively to achieve organizational goals.",
    learners: "3.2k",
    duration: "4 Weeks",
    image: "https://picsum.photos/seed/team1/400/250",
    keyLearning: ["Team Dynamics", "Trust Building", "Accountability Culture", "Workplace Diversity", "Problem Solving"],
    outcomes: ["Stronger Team Cohesion", "Increased Productivity", "Improved Engagement"]
  },
  { 
    title: "Time Management", 
    category: "Productivity",
    overview: "Help employees maximize productivity through effective time utilization and prioritization techniques.",
    learners: "2.5k",
    duration: "3 Weeks",
    image: "https://picsum.photos/seed/time1/400/250",
    keyLearning: ["Goal Setting", "Prioritization Frameworks", "Managing Distractions", "Delegation Skills", "Workplace Efficiency"],
    outcomes: ["Improved Productivity", "Better Task Management", "Reduced Stress Levels"]
  },
  { 
    title: "AI & Digital Skills", 
    category: "Future Tech",
    overview: "Prepare employees and leaders for the future of work through AI literacy and digital transformation awareness.",
    learners: "5.1k",
    duration: "10 Weeks",
    image: "https://picsum.photos/seed/ai1/400/250",
    keyLearning: ["Generative AI Apps", "ChatGPT for Business", "AI Productivity Tools", "Digital Fundamentals", "Data-Driven Decisions"],
    outcomes: ["Digital Readiness", "Enhanced Productivity", "AI Adoption Awareness"]
  }
];

export function Programs() {
  return (
    <section id="programs" className="section-padding bg-gray-50/50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <Badge variant="outline" className="text-primary border-primary/20 bg-primary/5 mb-4 rounded-md font-bold px-3 py-1">
              CORPORATE CATALOG
            </Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1a2b3c] mb-4">
              Transforming Talent into Performance Excellence
            </h2>
            <p className="text-gray-500 text-lg">
              Explore our results-driven learning solutions designed for the modern business environment.
            </p>
          </div>
          <Button variant="outline" className="border-primary text-primary hover:bg-primary/5 font-bold px-8">
            Download Catalog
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
                    4.8+
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {program.learners}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={14} />
                    {program.duration}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#1a2b3c] mb-3 group-hover:text-primary transition-colors">
                  {program.title}
                </h3>
                
                <p className="text-sm text-gray-500 line-clamp-2 mb-6">
                  {program.overview}
                </p>

                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="w-full bg-white border border-primary/20 text-[#1a2b3c] hover:bg-primary hover:text-white transition-all font-bold group">
                      Explore Details
                      <ArrowRight size={16} className="ml-2" />
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle className="text-2xl font-bold text-primary">{program.title}</DialogTitle>
                      <DialogDescription className="text-lg font-medium text-gray-700 pt-2">
                        {program.overview}
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
                      <div>
                        <h4 className="font-bold text-[#1a2b3c] mb-4 flex items-center gap-2">
                          <BookOpen className="text-primary" size={18} />
                          Key Learning Areas
                        </h4>
                        <ul className="space-y-3">
                          {program.keyLearning.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                              <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div className="bg-primary/5 p-6 rounded-2xl">
                        <h4 className="font-bold text-primary mb-4 flex items-center gap-2">
                          <CheckCircle2 size={18} />
                          Outcomes
                        </h4>
                        <ul className="space-y-3">
                          {program.outcomes.map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm font-bold text-gray-700">
                              <span className="text-primary">✔️</span>
                              {item}
                            </li>
                          ))}
                        </ul>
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