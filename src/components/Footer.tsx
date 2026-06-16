
"use client";

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative bg-black/40 backdrop-blur-md pt-20 pb-10 px-6 mt-20 border-t border-white/5">
      {/* Aurora glow strip */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent opacity-50 shadow-[0_0_20px_rgba(6,182,212,0.5)]" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-3xl font-headline font-bold gold-gradient-text mb-6">NS Global Learning Solutions</h2>
            <p className="text-white/60 text-lg mb-8 leading-relaxed max-w-md">
              Transforming Talent into Performance Excellence. Leading provider of industry-focused corporate training solutions in India.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-white/10 hover:text-accent transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-code tracking-widest uppercase">Quick Links</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-accent transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">All Programs</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Industries</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 font-code tracking-widest uppercase">Contact Us</h4>
            <ul className="space-y-4 text-white/60">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-accent" />
                <span>info@nsglobal.in</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-accent" />
                <span>+91 (800) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-accent" />
                <span>Mumbai, Bangalore & Delhi, India</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/5 mb-8" />
        
        <div className="flex flex-col md:row items-center justify-between gap-4 text-sm text-white/40">
          <p>© {new Date().getFullYear()} NS Global Learning Solutions. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
