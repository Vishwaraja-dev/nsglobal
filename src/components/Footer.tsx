"use client";

import React from 'react';
import { Separator } from '@/components/ui/separator';
import { Facebook, Linkedin, Twitter, Mail, Phone, MapPin, Youtube } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-[#1a2b3c] text-white pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
              <span className="text-primary font-extrabold text-3xl">NS</span>
              <span className="tracking-tight">GLOBAL</span>
            </h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              India's fastest growing corporate upskilling platform. Building the next generation of industry leaders.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Youtube, Facebook, Twitter].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center hover:bg-primary transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Company</h4>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">About Our Story</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Career at NS Global</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Partner with Us</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Support</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Popular Courses</h4>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li><a href="#" className="hover:text-primary transition-colors">Generative AI Mastery</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Leadership for CXOs</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Sales Excellence</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Customer Success</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Business Communication</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Reach Us</h4>
            <ul className="space-y-4 text-gray-400 text-sm font-medium">
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-primary" />
                <span>support@nsglobal.com</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-primary" />
                <span>+91 1800-NS-GLOBAL</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-primary mt-1" />
                <span>Tech Park, Koramangala, Bangalore, KA, India</span>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10 mb-8" />
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-bold text-gray-500 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} NS GLOBAL LEARNING SOLUTIONS PVT LTD.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}