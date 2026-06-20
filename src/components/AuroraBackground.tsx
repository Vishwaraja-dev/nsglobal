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
    let lightStreaks: LightStreak[] = [];
    let isMobile = false;

    const colors = {
      blue: 'rgba(37, 99, 235, 0.04)',
      green: 'rgba(16, 185, 129, 0.04)',
      teal: 'rgba(20, 184, 166, 0.04)',
      softBlue: 'rgba(147, 197, 253, 0.03)',
      softGreen: 'rgba(167, 243, 208, 0.03)',
    };

    class Particle {
      x: number; y: number; vx: number; vy: number; size: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 1.5 + 0.5;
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
          if (dist < 150) {
            const force = (150 - dist) / 150;
            this.x += (dx / dist) * force * 2;
            this.y += (dy / dist) * force * 2;
          }
        }
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.05)';
        ctx.fill();
      }
    }

    class Orb {
      x: number; y: number; r: number; color: string; angle: number; speed: number;
      constructor(color: string) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * (isMobile ? 200 : 300) + (isMobile ? 150 : 250);
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = 0.0005 + Math.random() * 0.0005;
      }
      update() {
        this.angle += this.speed;
        this.x += Math.cos(this.angle) * 0.4;
        this.y += Math.sin(this.angle) * 0.4;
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

    class LightStreak {
      x: number; y: number; length: number; angle: number; rotSpeed: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.length = Math.random() * (isMobile ? 300 : 500) + (isMobile ? 150 : 300);
        this.angle = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.002;
      }
      update() {
        this.angle += this.rotSpeed;
      }
      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        const grad = ctx.createLinearGradient(-this.length / 2, 0, this.length / 2, 0);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.02)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(-this.length / 2, -1, this.length, 1);
        ctx.restore();
      }
    }

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      isMobile = width < 768;
      
      const particleCount = isMobile ? 40 : 90;
      const streakCount = isMobile ? 10 : 18;

      particles = Array.from({ length: particleCount }, () => new Particle());
      orbs = [
        new Orb(colors.blue),
        new Orb(colors.green),
        new Orb(colors.teal),
        new Orb(colors.softBlue),
        new Orb(colors.softGreen)
      ];
      lightStreaks = Array.from({ length: streakCount }, () => new LightStreak());
    };

    const drawGrid = () => {
      if (!ctx) return;
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.015)';
      ctx.lineWidth = 1;
      const gridSize = isMobile ? 60 : 120;
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#F3F4F6'; /* Match soft grey background */
      ctx.fillRect(0, 0, width, height);

      orbs.forEach(orb => { orb.update(); orb.draw(); });
      drawGrid();
      
      lightStreaks.forEach(streak => { streak.update(); streak.draw(); });

      particles.forEach((p, i) => {
        p.update();
        p.draw();
        // Skip connections on mobile for performance
        if (!isMobile) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 150) {
              ctx.beginPath();
              ctx.strokeStyle = `rgba(37, 99, 235, ${0.05 * (1 - dist / 150)})`;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      });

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
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove);

    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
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