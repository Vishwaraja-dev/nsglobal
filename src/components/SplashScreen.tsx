"use client";

import React, { useEffect, useState } from 'react';

export function SplashScreen() {
  const [isVisible, setIsVisible] = useState(true);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => {
      setIsExiting(true);
    }, 2500);

    const removeTimer = setTimeout(() => {
      setIsVisible(false);
    }, 3500);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0A0F1E] transition-all duration-1000 ease-in-out ${isExiting ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100'}`}>
      {/* Background Ambient Glow */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[120px] animate-pulse" />
      </div>

      <div className="relative flex flex-col items-center">
        {/* Futuristic Gooey Merge Animation */}
        <div className="relative w-32 h-32 flex items-center justify-center">
          <svg className="absolute w-full h-full" viewBox="0 0 100 100">
            <defs>
              <filter id="goo">
                <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur" />
                <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7" result="goo" />
                <feBlend in="SourceGraphic" in2="goo" />
              </filter>
            </defs>
            <g filter="url(#goo)" className="fill-primary">
              <circle cx="50" cy="50" r="10" className="animate-pulse" />
              <circle cx="50" cy="50" r="6" className="animate-node-merge-1" />
              <circle cx="50" cy="50" r="6" className="animate-node-merge-2" />
              <circle cx="50" cy="50" r="6" className="animate-node-merge-3" />
              <circle cx="50" cy="50" r="6" className="animate-node-merge-4" />
            </g>
          </svg>
          
          <div className="absolute w-full h-full border border-white/5 rounded-full animate-[spin_10s_linear_infinite]" />
          <div className="absolute w-[85%] h-[85%] border border-primary/20 rounded-full animate-[spin_6s_linear_infinite_reverse]" />
          <div className="absolute w-[70%] h-[70%] border-t border-primary/40 rounded-full animate-spin" />
        </div>

        {/* Brand Reveal */}
        <div className="mt-16 text-center space-y-6">
          <div className="flex items-center justify-center gap-0 group">
            <div className="relative animate-in slide-in-from-bottom duration-700">
              <span className="text-primary font-black text-5xl tracking-tighter">NS</span>
              <svg className="absolute -bottom-1 -left-1 w-[120%] h-4 overflow-visible" viewBox="0 0 100 20">
                <path 
                  d="M 5 15 Q 50 25 95 15" 
                  fill="none" 
                  stroke="#D4AF37" 
                  strokeWidth="3" 
                  strokeLinecap="round"
                  className="animate-[logo-path_2s_ease-in-out_infinite]"
                />
              </svg>
            </div>
            <div className="ml-5 flex flex-col -space-y-1 animate-in slide-in-from-bottom duration-700 delay-100">
              <span className="font-serif italic font-medium text-white tracking-[0.3em] text-3xl">GLOBAL</span>
              <span className="text-[10px] text-white/30 font-bold uppercase tracking-[0.8em] font-sans">Learning Solutions</span>
            </div>
          </div>
          
          <div className="flex flex-col items-center gap-2">
            <div className="h-[1px] w-48 bg-white/10 relative overflow-hidden">
              <div className="absolute h-full bg-primary w-full -translate-x-full animate-[loading-bar_2s_ease-in-out_infinite]" />
            </div>
            <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.8em] mt-2 animate-pulse">
              Architecting Excellence
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes loading-bar {
          0% { transform: translateX(-100%); }
          50% { transform: translateX(0); }
          100% { transform: translateX(100%); }
        }

        @keyframes logo-path {
          0%, 100% { stroke-dasharray: 100, 0; stroke-dashoffset: 0; opacity: 0.8; }
          50% { stroke-dasharray: 50, 50; stroke-dashoffset: 25; opacity: 1; stroke: #4F46E5; }
        }
        
        .animate-node-merge-1 { animation: node-1 3s cubic-bezier(0.77, 0, 0.175, 1) infinite; }
        .animate-node-merge-2 { animation: node-2 3s cubic-bezier(0.77, 0, 0.175, 1) infinite; }
        .animate-node-merge-3 { animation: node-3 3s cubic-bezier(0.77, 0, 0.175, 1) infinite; }
        .animate-node-merge-4 { animation: node-4 3s cubic-bezier(0.77, 0, 0.175, 1) infinite; }

        @keyframes node-1 {
          0%, 100% { transform: translate(0, -35px); }
          50% { transform: translate(0, 0); }
        }
        @keyframes node-2 {
          0%, 100% { transform: translate(35px, 0); }
          50% { transform: translate(0, 0); }
        }
        @keyframes node-3 {
          0%, 100% { transform: translate(0, 35px); }
          50% { transform: translate(0, 0); }
        }
        @keyframes node-4 {
          0%, 100% { transform: translate(-35px, 0); }
          50% { transform: translate(0, 0); }
        }
      `}</style>
    </div>
  );
}
