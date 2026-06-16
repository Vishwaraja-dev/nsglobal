
import React from 'react';
import { AuroraBackground } from '@/components/AuroraBackground';
import { Hero } from '@/components/Hero';
import { Programs } from '@/components/Programs';
import { Industries } from '@/components/Industries';
import { WhyChooseUs } from '@/components/WhyChooseUs';
import { AiNavigator } from '@/components/AiNavigator';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden">
      {/* Immersive animated background blobs */}
      <AuroraBackground />
      
      {/* Navigation - simplified floating pill for this proposal */}
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-8 py-3 glass-panel flex items-center gap-10">
        <span className="font-headline font-bold text-lg gold-gradient-text tracking-tight">NS GLOBAL</span>
        <div className="hidden md:flex items-center gap-8 text-xs font-code uppercase tracking-[0.15em] text-white/70">
          <a href="#" className="hover:text-white transition-colors">Programs</a>
          <a href="#" className="hover:text-white transition-colors">Industries</a>
          <a href="#" className="hover:text-white transition-colors">About</a>
          <a href="#" className="hover:text-white transition-colors">Contact</a>
        </div>
      </nav>

      <Hero />
      <Programs />
      <AiNavigator />
      <Industries />
      <WhyChooseUs />
      <Footer />
    </main>
  );
}
