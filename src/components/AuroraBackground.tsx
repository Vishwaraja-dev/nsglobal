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
    let isMobile = false;
    let time = 0;

    const colors = {
      blue: 'rgba(37, 99, 235, 0.08)',
      green: 'rgba(16, 185, 129, 0.08)',
      indigo: 'rgba(79, 70, 229, 0.05)',
      softGrey: '#F3F4F6'
    };

    class Particle {
      x: number; y: number; vx: number; vy: number; size: number; baseSize: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.2;
        this.vy = (Math.random() - 0.5) * 0.2;
        this.baseSize = Math.random() * 1.5 + 0.5;
        this.size = this.baseSize;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        
        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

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
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${0.1 + Math.sin(time * 0.01) * 0.05})`;
        ctx.fill();
      }
    }

    class Orb {
      x: number; y: number; r: number; color: string; angle: number; speed: number;
      constructor(color: string) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * 400 + 300;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = 0.0002 + Math.random() * 0.0003;
      }
      update() {
        this.angle += this.speed;
        this.x += Math.cos(this.angle) * 0.5;
        this.y += Math.sin(this.angle) * 0.5;
      }
      draw() {
        if (!ctx) return;
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
        grad.addColorStop(0, this.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      isMobile = width < 768;
      
      const particleCount = isMobile ? 30 : 80;
      particles = Array.from({ length: particleCount }, () => new Particle());
      
      orbs = [
        new Orb(colors.blue),
        new Orb(colors.green),
        new Orb(colors.indigo),
        new Orb('rgba(255, 255, 255, 0.05)')
      ];
    };

    const drawGrid = () => {
      if (!ctx) return;
      const gridSize = isMobile ? 80 : 120;
      const perspective = 0.8;
      
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.03)';
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        
        let dx = 0;
        if (mouseRef.current.active) {
          const dist = Math.abs(x - mouseRef.current.x);
          dx = Math.max(0, (200 - dist) / 200) * 20 * (x < mouseRef.current.x ? -1 : 1);
        }

        ctx.lineTo(x + dx, height);
        ctx.stroke();
      }

      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        
        let dy = 0;
        if (mouseRef.current.active) {
          const dist = Math.abs(y - mouseRef.current.y);
          dy = Math.max(0, (200 - dist) / 200) * 20 * (y < mouseRef.current.y ? -1 : 1);
        }

        ctx.lineTo(width, y + dy);
        ctx.stroke();
      }
    };

    const animate = () => {
      time++;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colors.softGrey;
      ctx.fillRect(0, 0, width, height);

      orbs.forEach(orb => { orb.update(); orb.draw(); });
      
      drawGrid();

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
              ctx.strokeStyle = `rgba(37, 99, 235, ${0.08 * (1 - dist / 150)})`;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      });

      // Subtle scanline effect
      ctx.fillStyle = 'rgba(37, 99, 235, 0.005)';
      const scanY = (time * 2) % height;
      ctx.fillRect(0, scanY, width, 2);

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
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 bg-[#F3F4F6]"
      style={{ touchAction: 'none' }}
    />
  );
}