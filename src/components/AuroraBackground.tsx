
"use client";

import React from 'react';

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
      <div 
        className="aurora-blob bg-[#C026D3] w-[600px] h-[600px] top-[-10%] left-[-10%] animate-aurora-slow" 
        style={{ animationDelay: '0s' }}
      />
      <div 
        className="aurora-blob bg-[#3B82F6] w-[700px] h-[700px] bottom-[-20%] right-[-10%] animate-aurora-slow" 
        style={{ animationDelay: '-5s' }}
      />
      <div 
        className="aurora-blob bg-[#06B6D4] w-[500px] h-[500px] top-[20%] right-[10%] animate-aurora-slow" 
        style={{ animationDelay: '-10s' }}
      />
      <div 
        className="aurora-blob bg-[#2A1B6E] w-[800px] h-[800px] bottom-[10%] left-[5%] animate-aurora-slow" 
        style={{ animationDelay: '-15s' }}
      />
    </div>
  );
}
