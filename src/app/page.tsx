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

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white">
      {/* Background with subtle GUVI-like gradients */}
      <AuroraBackground />
      
      {/* Navigation - Professional GUVI Style */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-10">
            <div className="flex items-center gap-2">
              <span className="text-primary font-black text-2xl">NS</span>
              <span className="font-bold text-[#1a2b3c] tracking-tight text-xl">GLOBAL</span>
            </div>
            
            <div className="hidden lg:flex items-center gap-8 text-sm font-bold text-[#1a2b3c]/70">
              <a href="#" className="hover:text-primary transition-colors">Programs</a>
              <a href="#" className="hover:text-primary transition-colors">Corporate Solutions</a>
              <a href="#" className="hover:text-primary transition-colors">Success Stories</a>
              <a href="#" className="hover:text-primary transition-colors">Resources</a>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" className="hidden md:flex font-bold text-[#1a2b3c]">Login</Button>
            <Button className="bg-primary hover:bg-primary/90 font-bold px-6 shadow-md shadow-primary/10">Sign Up</Button>
            <Button variant="ghost" size="icon" className="lg:hidden">
              <Menu />
            </Button>
          </div>
        </div>
      </nav>

      <Hero />
      <Programs />
      <AiNavigator />
      <WhyChooseUs />
      <Industries />
      <Footer />
    </main>
  );
}