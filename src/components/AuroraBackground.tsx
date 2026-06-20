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
    let scanlineY = 0;

    const colors = {
      purple: 'rgba(147, 51, 234, 0.3)',
      cyan: 'rgba(6, 182, 212, 0.3)',
      teal: 'rgba(20, 184, 166, 0.3)',
      orange: 'rgba(249, 115, 22, 0.2)',
      rose: 'rgba(244, 63, 94, 0.2)',
    };

    class Particle {
      x: number; y: number; vx: number; vy: number; size: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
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
            this.x += (dx / dist) * force * 3;
            this.y += (dy / dist) * force * 3;
          }
        }
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.fill();
      }
    }

    class Orb {
      x: number; y: number; r: number; color: string; angle: number; speed: number;
      constructor(color: string) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * 250 + 200;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = 0.001 + Math.random() * 0.001;
      }
      update() {
        this.angle += this.speed;
        this.x += Math.cos(this.angle) * 0.6;
        this.y += Math.sin(this.angle) * 0.6;

        if (mouseRef.current.active) {
          const dx = this.x - mouseRef.current.x;
          const dy = this.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 400) {
            const scale = 1 + (400 - dist) / 800;
            this.r = (Math.random() * 250 + 200) * scale;
          }
        }
      }
      draw() {
        if (!ctx) return;
        const grad = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.r);
        grad.addColorStop(0, this.color);
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.globalCompositeOperation = 'screen';
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    class LightStreak {
      x: number; y: number; length: number; angle: number; rotSpeed: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.length = Math.random() * 400 + 200;
        this.angle = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.005;
      }
      update() {
        this.angle += this.rotSpeed;
        this.x += Math.cos(this.angle) * 0.3;
        this.y += Math.sin(this.angle) * 0.3;
      }
      draw() {
        if (!ctx) return;
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);
        const grad = ctx.createLinearGradient(-this.length / 2, 0, this.length / 2, 0);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(0.5, 'rgba(79, 70, 229, 0.1)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.fillRect(-this.length / 2, -1, this.length, 2);
        ctx.restore();
      }
    }

    const init = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      particles = Array.from({ length: 90 }, () => new Particle());
      orbs = [
        new Orb(colors.purple),
        new Orb(colors.cyan),
        new Orb(colors.teal),
        new Orb(colors.orange),
        new Orb(colors.rose)
      ];
      lightStreaks = Array.from({ length: 18 }, () => new LightStreak());
    };

    const drawGrid = () => {
      if (!ctx) return;
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.lineWidth = 1;
      const gridSize = 100;
      const mouseX = mouseRef.current.x;
      const mouseY = mouseRef.current.y;

      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        for (let y = 0; y <= height; y += 15) {
          let dx = x;
          let dy = y;
          if (mouseRef.current.active) {
            const dist = Math.sqrt((x - mouseX) ** 2 + (y - mouseY) ** 2);
            if (dist < 250) {
              const force = (250 - dist) / 250;
              dx += (mouseX - x) * force * 0.3;
              dy += (mouseY - y) * force * 0.3;
            }
          }
          if (y === 0) ctx.moveTo(dx, dy);
          else ctx.lineTo(dx, dy);
        }
        ctx.stroke();
      }

      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 15) {
          let dx = x;
          let dy = y;
          if (mouseRef.current.active) {
            const dist = Math.sqrt((x - mouseX) ** 2 + (y - mouseY) ** 2);
            if (dist < 250) {
              const force = (250 - dist) / 250;
              dx += (mouseX - x) * force * 0.3;
              dy += (mouseY - y) * force * 0.3;
            }
          }
          if (x === 0) ctx.moveTo(dx, dy);
          else ctx.lineTo(dx, dy);
        }
        ctx.stroke();
      }
    };

    const drawScanline = () => {
      if (!ctx) return;
      scanlineY = (scanlineY + 2) % height;
      const grad = ctx.createLinearGradient(0, scanlineY - 150, 0, scanlineY + 150);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, 'rgba(255, 255, 255, 0.05)');
      grad.addColorStop(1, 'transparent');
      ctx.fillStyle = grad;
      ctx.fillRect(0, scanlineY - 150, width, 300);
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = '#0A0F1E';
      ctx.fillRect(0, 0, width, height);

      orbs.forEach(orb => { orb.update(); orb.draw(); });
      drawGrid();
      drawScanline();
      
      lightStreaks.forEach(streak => { streak.update(); streak.draw(); });

      particles.forEach((p, i) => {
        p.update();
        p.draw();
        for (let j = i + 1; j < particles.length; j++) {
          const dx = p.x - particles[j].x;
          const dy = p.y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 * (1 - dist / 120)})`;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener('resize', init);
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handleMouseLeave = () => {
      mouseRef.current.active = false;
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', init);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 bg-[#0A0F1E]"
      style={{ touchAction: 'none' }}
    />
  );
}