"use client";

import React, { useEffect, useState } from 'react';

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-white animate-out fade-out duration-1000 fill-mode-forwards">
      <div className="relative flex items-center justify-center mb-12">
        {/* Animated Background Pulse */}
        <div className="absolute w-32 h-32 bg-primary/5 rounded-full animate-pulse-soft blur-2xl" />
        
        {/* Container for Orbit */}
        <div className="relative w-20 h-20 animate-splash-orbit">
          {/* Top Left Ball */}
          <div 
            className="absolute top-0 left-0 w-7 h-7 bg-primary rounded-full shadow-lg shadow-primary/20 animate-ball-merge" 
            style={{ '--tw-start-x': '-12px', '--tw-start-y': '-12px' } as React.CSSProperties}
          />
          {/* Top Right Ball */}
          <div 
            className="absolute top-0 right-0 w-7 h-7 bg-primary/90 rounded-full shadow-lg shadow-primary/20 animate-ball-merge" 
            style={{ '--tw-start-x': '12px', '--tw-start-y': '-12px' } as React.CSSProperties}
          />
          {/* Bottom Right Ball */}
          <div 
            className="absolute bottom-0 right-0 w-7 h-7 bg-primary/80 rounded-full shadow-lg shadow-primary/20 animate-ball-merge" 
            style={{ '--tw-start-x': '12px', '--tw-start-y': '12px' } as React.CSSProperties}
          />
          {/* Bottom Left Ball */}
          <div 
            className="absolute bottom-0 left-0 w-7 h-7 bg-primary/70 rounded-full shadow-lg shadow-primary/20 animate-ball-merge" 
            style={{ '--tw-start-x': '-12px', '--tw-start-y': '12px' } as React.CSSProperties}
          />
        </div>
        
        {/* Central Core Glow */}
        <div className="absolute w-6 h-6 bg-primary rounded-full blur-sm opacity-50" />
      </div>
      
      <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
        <h2 className="text-3xl font-black text-[#1a2b3c] flex items-center gap-1 tracking-tighter">
          <span className="text-primary">NS</span>
          <span>GLOBAL</span>
        </h2>
        <div className="h-1 w-12 bg-primary/20 mx-auto mt-3 rounded-full overflow-hidden">
          <div className="h-full bg-primary w-full -translate-x-full animate-in slide-in-from-left duration-[2500ms]" />
        </div>
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.3em] mt-4 opacity-70">
          Transforming Performance
        </p>
      </div>
    </div>
  );
}