"use client";

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#0A0F1E] text-white pt-32 pb-16 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 mb-32">
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-4 flex items-center gap-3">
                <span className="text-[#4F46E5] font-black text-4xl tracking-tighter">NS</span>
                <span className="font-serif italic font-medium tracking-wider text-3xl">GLOBAL</span>
              </h2>
              <p className="text-white/40 max-w-md leading-relaxed font-light font-sans italic text-lg">
                India's premiere corporate upskilling destination. We are building the next generation of global industry leaders.
              </p>
            </div>
            <div className="flex gap-8">
              {[Linkedin, Youtube, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="text-white/20 hover:text-[#D4AF37] transition-all transform hover:scale-125">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-3 gap-16">
            <div>
              <h4 className="text-[#D4AF37] font-bold mb-10 uppercase text-[10px] tracking-[0.4em]">Establishment</h4>
              <ul className="space-y-6 text-white/50 text-[13px] font-medium tracking-wider uppercase">
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">The NS Story</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Success Narratives</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Partnerships</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Support Concierge</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#D4AF37] font-bold mb-10 uppercase text-[10px] tracking-[0.4em]">Elite Programs</h4>
              <ul className="space-y-6 text-white/50 text-[13px] font-medium tracking-wider uppercase">
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Generative AI</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Executive Presence</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Sales Mastery</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Strategic CX</a></li>
                <li><a href="#" className="hover:text-[#4F46E5] transition-colors">Corporate Ethos</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#D4AF37] font-bold mb-10 uppercase text-[10px] tracking-[0.4em]">Contact</h4>
              <ul className="space-y-8 text-white/50 text-[13px] font-light">
                <li className="flex items-center gap-4">
                  <Mail size={16} className="text-[#4F46E5]" />
                  <span>concierge@nsglobal.com</span>
                </li>
                <li className="flex items-center gap-4">
                  <Phone size={16} className="text-[#4F46E5]" />
                  <span>1800-NS-GLOBAL</span>
                </li>
                <li className="flex items-start gap-4">
                  <MapPin size={16} className="text-[#4F46E5] mt-1" />
                  <span className="leading-relaxed font-serif italic">Tech Enclave, Bangalore, <br />KA, India</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <Separator className="bg-white/5 mb-16" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-10 text-[10px] font-bold text-white/20 uppercase tracking-[0.5em]">
          <p>© {new Date().getFullYear()} NS GLOBAL LEARNING SOLUTIONS PVT LTD.</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Bespoke Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
