"use client";

import React from 'react';

export function AuroraBackground() {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0 bg-[#0A0F1E]" />
      
      {/* Animated Luxury Blobs */}
      <div className="absolute top-[-20%] left-[-10%] w-[80%] h-[80%] bg-[#4F46E5]/10 rounded-full blur-[150px] animate-aurora-slow mix-blend-screen" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] bg-[#D4AF37]/5 rounded-full blur-[120px] animate-aurora-slow animation-delay-2000 mix-blend-screen" />
      
      {/* Subtle Texture Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02]" 
        style={{ 
          backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
          backgroundSize: '30px 30px' 
        }}
      />
      
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(10,15,30,0.4)_100%)]" />
    </div>
  );
}
