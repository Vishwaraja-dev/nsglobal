"use client";

import React, { useEffect, useState } from 'react';

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-white animate-out fade-out duration-700 fill-mode-forwards">
      <div className="relative flex items-center justify-center">
        {/* Container for rotation */}
        <div className="relative w-24 h-24 animate-splash-rotate">
          {/* Top Left Ball */}
          <div className="absolute top-0 left-0 w-6 h-6 bg-primary rounded-full animate-ball-merge-1" />
          {/* Top Right Ball */}
          <div className="absolute top-0 right-0 w-6 h-6 bg-primary/80 rounded-full animate-ball-merge-2" />
          {/* Bottom Right Ball */}
          <div className="absolute bottom-0 right-0 w-6 h-6 bg-primary/60 rounded-full animate-ball-merge-3" />
          {/* Bottom Left Ball */}
          <div className="absolute bottom-0 left-0 w-6 h-6 bg-primary/40 rounded-full animate-ball-merge-4" />
        </div>
        
        {/* Centered pulse ball that appears when they merge */}
        <div className="absolute w-8 h-8 bg-primary rounded-full animate-pulse blur-sm opacity-50" />
      </div>
      
      <div className="absolute bottom-12 text-center">
        <h2 className="text-2xl font-black text-[#1a2b3c] flex items-center gap-1">
          <span className="text-primary">NS</span>
          <span>GLOBAL</span>
        </h2>
        <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-2 animate-pulse">
          Initializing Excellence
        </p>
      </div>
    </div>
  );
}
