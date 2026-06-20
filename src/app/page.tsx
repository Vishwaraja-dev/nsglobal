"use client";

import React, { useState, useEffect } from 'react';
import { AuroraBackground } from '@/components/AuroraBackground';
import { Hero } from '@/components/Hero';
import { Programs } from '@/components/Programs';
import { Industries } from '@/components/Industries';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { AiNavigator } from '@/components/AiNavigator';
import { Footer } from '@/components/Footer';
import { SplashScreen } from '@/components/SplashScreen';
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
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    // Reveal content after splash logic completes
    const timer = setTimeout(() => {
      setShowContent(true);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "AI Advisor", href: "#ai-advisor" },
    { name: "The Advantage", href: "#why-us" },
    { name: "Sectors", href: "#industries" },
  ];

  return (
    <>
      <SplashScreen />
      <main className={`relative min-h-screen transition-all duration-1000 ${showContent ? 'opacity-100' : 'opacity-0'}`}>
        <AuroraBackground />
        
        <nav className="glass-nav">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <a href="#home" className="flex items-center gap-2 group">
              <span className="text-primary font-black text-3xl tracking-tighter transition-transform group-hover:scale-110">NS</span>
              <span className="font-serif italic font-medium text-white tracking-widest text-xl">GLOBAL</span>
            </a>
            
            <div className="hidden lg:flex items-center gap-12 text-[10px] font-bold uppercase tracking-[0.4em] text-white/50">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className="hover:text-[#D4AF37] transition-all relative group/link"
                >
                  {link.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover/link:w-full transition-all duration-500" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="ghost" size="icon" className="lg:hidden text-white/70 hover:text-white">
                    <Menu />
                  </Button>
                </SheetTrigger>
                <SheetContent side="right" className="bg-[#0A0F1E] border-l-white/5 text-white">
                  <SheetHeader>
                    <SheetTitle className="text-left flex items-center gap-2">
                      <span className="text-primary font-black text-2xl">NS</span>
                      <span className="font-serif italic text-white tracking-widest text-xl">GLOBAL</span>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col gap-8 mt-20">
                    {navLinks.map((link) => (
                      <a 
                        key={link.name} 
                        href={link.href} 
                        className="text-2xl font-serif italic text-white/50 hover:text-[#D4AF37] transition-all"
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

        <div id="home" className="relative z-10">
          <Hero />
        </div>
        
        <div id="programs" className="relative z-10">
          <Programs />
        </div>

        <div id="ai-advisor" className="relative z-10">
          <AiNavigator />
        </div>

        <div id="why-us" className="relative z-10">
          <WhyChooseUs />
        </div>

        <div id="industries" className="relative z-10">
          <Industries />
        </div>

        <div className="relative z-10">
          <Footer />
        </div>
      </main>
    </>
  );
}
