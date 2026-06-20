"use client";

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin, Youtube } from 'lucide-react';

export function Footer() {
  const Logo = ({ className = "" }: { className?: string }) => (
    <div className={`flex items-center gap-0 group cursor-pointer ${className}`}>
      <div className="relative">
        <span className="text-primary font-black text-4xl tracking-tighter">NS</span>
        <svg className="absolute -bottom-1 -left-1 w-[120%] h-4 overflow-visible" viewBox="0 0 100 20">
          <path 
            d="M 5 15 Q 50 25 95 15" 
            fill="none" 
            stroke="#10B981" 
            strokeWidth="3" 
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="ml-4 flex flex-col -space-y-1">
        <span className="font-serif italic font-medium text-foreground tracking-[0.25em] text-3xl">GLOBAL</span>
        <span className="text-[9px] text-muted-foreground font-bold uppercase tracking-[0.5em] font-sans">Learning Solutions</span>
      </div>
    </div>
  );

  return (
    <footer className="pt-32 pb-16 px-6 bg-transparent border-t border-slate-200">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5 space-y-12">
            <div>
              <Logo className="mb-8" />
              <p className="text-muted-foreground max-w-md leading-relaxed font-light font-sans italic text-lg">
                India's premiere corporate upskilling destination. Architecting the next generation of global industry leaders through performance-driven learning.
              </p>
            </div>
            <div className="flex gap-10">
              {[Linkedin, Youtube, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-muted-foreground hover:text-primary transition-all transform hover:scale-125">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h4 className="text-primary font-bold mb-10 uppercase text-[10px] tracking-[0.5em]">Establishment</h4>
              <ul className="space-y-6 text-muted-foreground text-[11px] font-bold tracking-[0.2em] uppercase">
                <li><a href="#" className="hover:text-primary transition-colors">The NS Story</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Narratives</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Concierge</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-primary font-bold mb-10 uppercase text-[10px] tracking-[0.5em]">Elite Programs</h4>
              <ul className="space-y-6 text-muted-foreground text-[11px] font-bold tracking-[0.2em] uppercase">
                <li><a href="#" className="hover:text-primary transition-colors">Generative AI</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Presence</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Mastery</a></li>
                <li><a href="#" className="hover:text-primary transition-colors">Ethos</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-primary font-bold mb-10 uppercase text-[10px] tracking-[0.5em]">Contact</h4>
              <ul className="space-y-8 text-muted-foreground text-[13px] font-light">
                <li className="flex items-center gap-4">
                  <Mail size={16} className="text-secondary" />
                  <span>concierge@nsglobal.com</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={16} className="text-secondary" />
                  <span>1800-NS-GLOBAL</span>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin size={16} className="text-secondary mt-1" />
                  <span className="leading-relaxed font-serif italic text-foreground">Tech Enclave, Bangalore</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-slate-200 mb-16" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 text-[10px] font-bold text-muted-foreground uppercase tracking-[0.6em]">
          <p>© {new Date().getFullYear()} NS GLOBAL PVT LTD.</p>
          <div className="flex gap-16">
            <a href="#" className="hover:text-primary transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary transition-colors">Bespoke Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}