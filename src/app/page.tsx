"use client";

import React from 'react';
import { AuroraBackground } from '@/components/AuroraBackground';
import { Hero } from '@/components/Hero';
import { Programs } from '@/components/Programs';
import { Industries } from '@/components/Industries';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { AiNavigator } from '@/components/AiNavigator';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export default function Home() {
  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Programs", href: "#programs" },
    { name: "AI Advisor", href: "#ai-advisor" },
    { name: "The Advantage", href: "#why-us" },
    { name: "Sectors", href: "#industries" },
  ];

  return (
    <main className="relative min-h-screen">
      <nav className="glass-nav">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="text-[#4F46E5] font-black text-2xl tracking-tighter transition-transform group-hover:scale-110">NS</span>
            <span className="font-serif italic font-medium text-[#111827] tracking-wider text-xl">GLOBAL</span>
          </a>
          
          <div className="hidden lg:flex items-center gap-10 text-[13px] font-bold uppercase tracking-[0.2em] text-[#111827]/60">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                className="hover:text-[#D4AF37] transition-colors relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden text-[#111827]">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-[#0A0F1E] border-l-white/10 text-white">
                <SheetHeader>
                  <SheetTitle className="text-left flex items-center gap-2">
                    <span className="text-[#4F46E5] font-black text-2xl">NS</span>
                    <span className="font-serif italic text-white tracking-wider text-xl">GLOBAL</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-8 mt-16">
                  {navLinks.map((link) => (
                    <a 
                      key={link.name} 
                      href={link.href} 
                      className="text-2xl font-serif italic text-white/70 hover:text-[#D4AF37] transition-colors"
                    >
                      {link.name}
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      <div id="home">
        <Hero />
      </div>
      
      <div id="programs" className="bg-[#F9F6F1]">
        <Programs />
      </div>

      <div id="ai-advisor" className="bg-[#0A0F1E] text-white">
        <AiNavigator />
      </div>

      <div id="why-us" className="bg-white">
        <WhyChooseUs />
      </div>

      <div id="industries" className="bg-[#F9F6F1]">
        <Industries />
      </div>

      <Footer />
    </main>
  );
}
