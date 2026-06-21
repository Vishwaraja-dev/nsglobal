"use client";

import React, { useEffect, useRef } from 'react';

export function AuroraBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width: number, height: number;
    let particles: Particle[] = [];
    let orbs: Orb[] = [];
    let streaks: Streak[] = [];
    let isMobile = false;
    let time = 0;

    const colors = {
      blue: 'rgba(37, 99, 235, 0.05)',
      green: 'rgba(16, 185, 129, 0.04)',
      indigo: 'rgba(79, 70, 229, 0.03)',
      yellow: 'rgba(234, 179, 8, 0.02)',
      bg: '#F9FBF0'
    };

    class Streak {
      x: number; y: number; length: number; speed: number; opacity: number;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.length = Math.random() * 200 + 100;
        this.speed = Math.random() * 2 + 1;
        this.opacity = 0;
      }
      update() {
        this.x += this.speed;
        this.opacity = Math.sin((this.x / width) * Math.PI) * 0.1;
        if (this.x > width) this.reset();
      }
      draw() {
        if (!ctx) return;
        const grad = ctx.createLinearGradient(this.x, this.y, this.x - this.length, this.y);
        grad.addColorStop(0, `rgba(37, 99, 235, ${this.opacity})`);
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - this.length, this.y);
        ctx.stroke();
      }
    }

    class Particle {
      x: number; y: number; vx: number; vy: number; size: number; baseSize: number; depth: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.depth = Math.random();
        this.vx = (Math.random() - 0.5) * (0.1 + this.depth * 0.2);
        this.vy = (Math.random() - 0.5) * (0.1 + this.depth * 0.2);
        this.baseSize = Math.random() * 1.5 + 0.5;
        this.size = this.baseSize;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        if (mouseRef.current.active) {
          const dx = this.x - mouseRef.current.x;
          const dy = this.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            const force = (200 - dist) / 200;
            this.x += (dx / dist) * force * 3;
            this.y += (dy / dist) * force * 3;
            this.size = this.baseSize * (1 + force * 2);
          } else {
            this.size = this.baseSize;
          }
        }
      }
      draw() {
        if (!ctx) return;
        const alpha = 0.05 + this.depth * 0.1 + Math.sin(time * 0.01 + this.x) * 0.05;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
        ctx.fill();
      }
    }

    class Orb {
      x: number; y: number; r: number; color: string; angle: number; speed: number; pulse: number;
      constructor(color: string) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * 400 + 300;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = 0.0001 + Math.random() * 0.0001;
        this.pulse = Math.random() * Math.PI;
      }
      update() {
        this.angle += this.speed;
        this.pulse += 0.005;
        this.x += Math.cos(this.angle) * 0.4;
        this.y += Math.sin(this.angle) * 0.4;
      }
      draw() {
        if (!ctx) return;
        const currentR = this.r * (1 + Math.sin(this.pulse) * 0.1);
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, currentR);
        grad.addColorStop(0, this.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, currentR, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      isMobile = width < 768;
      
      const particleCount = isMobile ? 40 : 100;
      particles = Array.from({ length: particleCount }, () => new Particle());
      
      const streakCount = isMobile ? 4 : 10;
      streaks = Array.from({ length: streakCount }, () => new Streak());
      
      orbs = [
        new Orb(colors.blue),
        new Orb(colors.green),
        new Orb(colors.indigo),
        new Orb(colors.yellow),
        new Orb('rgba(255, 255, 255, 0.03)')
      ];
    };

    const drawGrid = () => {
      if (!ctx) return;
      const gridSize = isMobile ? 80 : 120;
      
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.03)';
      ctx.lineWidth = 0.5;

      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        for (let y = 0; y <= height; y += 10) {
          let dx = 0;
          if (mouseRef.current.active) {
            const dist = Math.sqrt((x - mouseRef.current.x)**2 + (y - mouseRef.current.y)**2);
            const force = Math.max(0, (250 - dist) / 250);
            dx = force * 25 * Math.sin(dist * 0.01 - time * 0.02);
          }
          if (y === 0) ctx.moveTo(x + dx, y);
          else ctx.lineTo(x + dx, y);
        }
        ctx.stroke();
      }

      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 10) {
          let dy = 0;
          if (mouseRef.current.active) {
            const dist = Math.sqrt((x - mouseRef.current.x)**2 + (y - mouseRef.current.y)**2);
            const force = Math.max(0, (250 - dist) / 250);
            dy = force * 25 * Math.sin(dist * 0.01 - time * 0.02);
          }
          if (x === 0) ctx.moveTo(x, y + dy);
          else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
    };

    const animate = () => {
      time++;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, width, height);

      orbs.forEach(orb => { orb.update(); orb.draw(); });
      
      drawGrid();
      
      streaks.forEach(streak => { streak.update(); streak.draw(); });

      particles.forEach((p, i) => {
        p.update();
        p.draw();
        
        if (!isMobile) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
              ctx.beginPath();
              const alpha = (0.05 * (1 - dist / 150)) * (p.depth * particles[j].depth);
              ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      });

      // Interactive Glow
      if (mouseRef.current.active) {
        const grad = ctx.createRadialGradient(
          mouseRef.current.x, mouseRef.current.y, 0,
          mouseRef.current.x, mouseRef.current.y, 300
        );
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.03)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', init);
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        mouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY, active: true };
      }
    };
    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-0">
      <canvas
        ref={canvasRef}
        className="w-full h-full bg-[#F9FBF0]"
        style={{ touchAction: 'none' }}
      />
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-50 contrast-150" />
    </div>
  );
}
