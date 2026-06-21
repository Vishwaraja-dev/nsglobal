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
    let nodes: NeuralNode[] = [];
    let isMobile = false;
    let time = 0;

    const colors = {
      blue: 'rgba(37, 99, 235, 0.08)',
      green: 'rgba(16, 185, 129, 0.06)',
      indigo: 'rgba(79, 70, 229, 0.04)',
      gold: 'rgba(234, 179, 8, 0.03)',
      bg: '#F9FBF0'
    };

    class NeuralNode {
      x: number; y: number; r: number; connections: number[];
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * 2 + 1;
        this.connections = [];
      }
      update() {
        this.x += Math.sin(time * 0.001 + this.y) * 0.2;
        this.y += Math.cos(time * 0.001 + this.x) * 0.2;
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
        ctx.fill();
      }
    }

    class Scanner {
      y: number; speed: number;
      constructor() {
        this.y = 0;
        this.speed = 1.5;
      }
      update() {
        this.y += this.speed;
        if (this.y > height) this.y = 0;
      }
      draw() {
        if (!ctx) return;
        const grad = ctx.createLinearGradient(0, this.y - 100, 0, this.y);
        grad.addColorStop(0, 'transparent');
        grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.05)');
        grad.addColorStop(1, 'rgba(16, 185, 129, 0.1)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, this.y - 100, width, 100);
        
        ctx.beginPath();
        ctx.moveTo(0, this.y);
        ctx.lineTo(width, this.y);
        ctx.strokeStyle = 'rgba(16, 185, 129, 0.2)';
        ctx.lineWidth = 0.5;
        ctx.stroke();
      }
    }

    const scanner = new Scanner();

    class Streak {
      x: number; y: number; length: number; speed: number; opacity: number;
      constructor() {
        this.reset();
      }
      reset() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.length = Math.random() * 300 + 200;
        this.speed = Math.random() * 4 + 2;
        this.opacity = 0;
      }
      update() {
        this.x += this.speed;
        this.opacity = Math.sin((this.x / width) * Math.PI) * 0.15;
        if (this.x > width) this.reset();
      }
      draw() {
        if (!ctx) return;
        const grad = ctx.createLinearGradient(this.x, this.y, this.x - this.length, this.y);
        grad.addColorStop(0, `rgba(37, 99, 235, ${this.opacity})`);
        grad.addColorStop(1, 'transparent');
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.5;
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
        this.vx = (Math.random() - 0.5) * (0.2 + this.depth * 0.4);
        this.vy = (Math.random() - 0.5) * (0.2 + this.depth * 0.4);
        this.baseSize = Math.random() * 2 + 1;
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
          if (dist < 250) {
            const force = (250 - dist) / 250;
            this.x += (dx / dist) * force * 5;
            this.y += (dy / dist) * force * 5;
            this.size = this.baseSize * (1 + force * 3);
          } else {
            this.size = this.baseSize;
          }
        }
      }
      draw() {
        if (!ctx) return;
        const alpha = 0.08 + this.depth * 0.15 + Math.sin(time * 0.02 + this.x) * 0.05;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${alpha})`;
        ctx.fill();
        
        if (Math.random() > 0.99) {
          ctx.beginPath();
          ctx.arc(this.x, this.y, this.size * 2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(37, 99, 235, ${alpha * 0.5})`;
          ctx.stroke();
        }
      }
    }

    class Orb {
      x: number; y: number; r: number; color: string; angle: number; speed: number; pulse: number;
      constructor(color: string) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * 500 + 400;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = 0.0002 + Math.random() * 0.0002;
        this.pulse = Math.random() * Math.PI;
      }
      update() {
        this.angle += this.speed;
        this.pulse += 0.008;
        this.x += Math.cos(this.angle) * 0.5;
        this.y += Math.sin(this.angle) * 0.5;
      }
      draw() {
        if (!ctx) return;
        const currentR = this.r * (1 + Math.sin(this.pulse) * 0.15);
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
      
      const particleCount = isMobile ? 50 : 120;
      particles = Array.from({ length: particleCount }, () => new Particle());
      
      const nodeCount = isMobile ? 20 : 40;
      nodes = Array.from({ length: nodeCount }, () => new NeuralNode());
      
      const streakCount = isMobile ? 6 : 15;
      streaks = Array.from({ length: streakCount }, () => new Streak());
      
      orbs = [
        new Orb(colors.blue),
        new Orb(colors.green),
        new Orb(colors.indigo),
        new Orb(colors.gold),
        new Orb('rgba(255, 255, 255, 0.04)')
      ];
    };

    const drawGrid = () => {
      if (!ctx) return;
      const gridSize = isMobile ? 80 : 140;
      
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.04)';
      ctx.lineWidth = 0.5;

      // Draw Main Grid
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        if (x % (gridSize * 2) === 0) ctx.setLineDash([5, 15]);
        else ctx.setLineDash([]);
        
        for (let y = 0; y <= height; y += 20) {
          let dx = 0;
          const dist = mouseRef.current.active ? Math.sqrt((x - mouseRef.current.x)**2 + (y - mouseRef.current.y)**2) : Infinity;
          if (dist < 300) {
            const force = Math.max(0, (300 - dist) / 300);
            dx = force * 40 * Math.sin(dist * 0.02 - time * 0.05);
          }
          if (y === 0) ctx.moveTo(x + dx, y);
          else ctx.lineTo(x + dx, y);
        }
        ctx.stroke();
      }

      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        if (y % (gridSize * 2) === 0) ctx.setLineDash([5, 15]);
        else ctx.setLineDash([]);
        
        for (let x = 0; x <= width; x += 20) {
          let dy = 0;
          const dist = mouseRef.current.active ? Math.sqrt((x - mouseRef.current.x)**2 + (y - mouseRef.current.y)**2) : Infinity;
          if (dist < 300) {
            const force = Math.max(0, (300 - dist) / 300);
            dy = force * 40 * Math.sin(dist * 0.02 - time * 0.05);
          }
          if (x === 0) ctx.moveTo(x, y + dy);
          else ctx.lineTo(x, y + dy);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);
    };

    const animate = () => {
      time++;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = colors.bg;
      ctx.fillRect(0, 0, width, height);

      orbs.forEach(orb => { orb.update(); orb.draw(); });
      
      drawGrid();
      scanner.update();
      scanner.draw();
      
      streaks.forEach(streak => { streak.update(); streak.draw(); });

      nodes.forEach((node, i) => {
        node.update();
        node.draw();
        
        // Connect nearby nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.sqrt((node.x - nodes[j].x)**2 + (node.y - nodes[j].y)**2);
          if (dist < 150) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      });

      particles.forEach((p, i) => {
        p.update();
        p.draw();
        
        if (!isMobile) {
          for (let j = i + 1; j < particles.length; j++) {
            const dx = p.x - particles[j].x;
            const dy = p.y - particles[j].y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < 120) {
              ctx.beginPath();
              const alpha = (0.07 * (1 - dist / 120)) * (p.depth * particles[j].depth);
              ctx.strokeStyle = `rgba(37, 99, 235, ${alpha})`;
              ctx.moveTo(p.x, p.y);
              ctx.lineTo(particles[j].x, particles[j].y);
              ctx.stroke();
            }
          }
        }
      });

      // Glitch Effect
      if (Math.random() > 0.995 && !isMobile) {
        const glitchY = Math.random() * height;
        const glitchH = Math.random() * 50;
        ctx.drawImage(canvas, 0, glitchY, width, glitchH, Math.random() * 10 - 5, glitchY, width, glitchH);
      }

      // Interactive Dynamic Glow
      if (mouseRef.current.active) {
        const grad = ctx.createRadialGradient(
          mouseRef.current.x, mouseRef.current.y, 0,
          mouseRef.current.x, mouseRef.current.y, 400
        );
        grad.addColorStop(0, 'rgba(37, 99, 235, 0.05)');
        grad.addColorStop(0.5, 'rgba(16, 185, 129, 0.02)');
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
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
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
      <div className="absolute inset-0 pointer-events-none opacity-[0.05] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-90 contrast-125" />
    </div>
  );
}
