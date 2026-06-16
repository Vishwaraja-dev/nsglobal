"use client";

import React from 'react';

export function AuroraBackground() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#f8fafc]">
      <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/4" />
      <div className="absolute bottom-0 left-0 w-[40%] h-[40%] bg-primary/3 rounded-full blur-[100px] translate-y-1/4 -translate-x-1/4" />
    </div>
  );
}