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
import { SplashScreen } from '@/components/SplashScreen';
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
    { name: "Why Us", href: "#why-us" },
    { name: "Industries", href: "#industries" },
  ];

  return (
    <main className="relative min-h-screen bg-white">
      <SplashScreen />
      <AuroraBackground />
      
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-10">
            <a href="#home" className="flex items-center gap-2">
              <span className="text-primary font-black text-2xl">NS</span>
              <span className="font-bold text-[#1a2b3c] tracking-tight text-xl">GLOBAL</span>
            </a>
            
            <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-[#1a2b3c]/70">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="hover:text-primary transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="lg:hidden">
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle className="text-left flex items-center gap-2">
                    <span className="text-primary font-black text-2xl">NS</span>
                    <span className="font-bold text-[#1a2b3c] tracking-tight text-xl">GLOBAL</span>
                  </SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-6 mt-10">
                  {navLinks.map((link) => (
                    <a 
                      key={link.name} 
                      href={link.href} 
                      className="text-lg font-bold text-[#1a2b3c] hover:text-primary transition-colors border-b border-gray-50 pb-2"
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
      <div id="programs">
        <Programs />
      </div>
      <div id="ai-advisor">
        <AiNavigator />
      </div>
      <div id="why-us">
        <WhyChooseUs />
      </div>
      <div id="industries">
        <Industries />
      </div>
      <Footer />
    </main>
  );
}
