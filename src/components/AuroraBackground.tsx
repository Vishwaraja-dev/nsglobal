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
      blue: 'rgba(37, 99, 235, 0.12)',
      green: 'rgba(16, 185, 129, 0.08)',
      indigo: 'rgba(79, 70, 229, 0.06)',
      gold: 'rgba(234, 179, 8, 0.04)',
      bg: '#F9FBF0'
    };

    class NeuralNode {
      x: number; y: number; r: number; vx: number; vy: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * 2 + 0.5;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;

        // Interaction
        if (mouseRef.current.active) {
          const dx = this.x - mouseRef.current.x;
          const dy = this.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 200) {
            const angle = Math.atan2(dy, dx);
            const force = (200 - dist) / 200;
            this.x += Math.cos(angle) * force * 2;
            this.y += Math.sin(angle) * force * 2;
          }
        }
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(37, 99, 235, 0.3)';
        ctx.fill();
      }
    }

    class Streak {
      points: {x: number, y: number}[];
      speed: number;
      opacity: number;
      width: number;
      constructor() {
        this.points = [];
        this.speed = Math.random() * 2 + 1;
        this.opacity = 0;
        this.width = Math.random() * 1.5 + 0.5;
        this.reset();
      }
      reset() {
        const x = Math.random() * width;
        const y = Math.random() * height;
        this.points = Array.from({length: 10}, (_, i) => ({x: x - i * 10, y: y}));
        this.opacity = 0;
      }
      update() {
        this.points.forEach(p => p.x += this.speed);
        if (this.points[0].x > width + 100) this.reset();
        this.opacity = Math.sin((this.points[0].x / width) * Math.PI) * 0.2;
      }
      draw() {
        if (!ctx || this.points.length < 2) return;
        ctx.beginPath();
        ctx.moveTo(this.points[0].x, this.points[0].y);
        for(let i = 1; i < this.points.length; i++) {
          ctx.lineTo(this.points[i].x, this.points[i].y);
        }
        ctx.strokeStyle = `rgba(16, 185, 129, ${this.opacity})`;
        ctx.lineWidth = this.width;
        ctx.lineCap = 'round';
        ctx.stroke();
      }
    }

    class Particle {
      x: number; y: number; vx: number; vy: number; size: number; alpha: number;
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.3;
        this.vy = (Math.random() - 0.5) * 0.3;
        this.size = Math.random() * 1.5 + 0.5;
        this.alpha = Math.random() * 0.4 + 0.1;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0) this.x = width;
        if (this.x > width) this.x = 0;
        if (this.y < 0) this.y = height;
        if (this.y > height) this.y = 0;
      }
      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(37, 99, 235, ${this.alpha})`;
        ctx.fill();
      }
    }

    class Orb {
      x: number; y: number; r: number; color: string; angle: number; speed: number; pulse: number;
      constructor(color: string) {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.r = Math.random() * 600 + 400;
        this.color = color;
        this.angle = Math.random() * Math.PI * 2;
        this.speed = 0.0001 + Math.random() * 0.0001;
        this.pulse = Math.random() * Math.PI;
      }
      update() {
        this.angle += this.speed;
        this.pulse += 0.005;
        this.x += Math.cos(this.angle) * 0.8;
        this.y += Math.sin(this.angle) * 0.8;
      }
      draw() {
        if (!ctx) return;
        const currentR = this.r * (1 + Math.sin(this.pulse) * 0.2);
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
      
      const nodeCount = isMobile ? 15 : 35;
      nodes = Array.from({ length: nodeCount }, () => new NeuralNode());
      
      const streakCount = isMobile ? 4 : 10;
      streaks = Array.from({ length: streakCount }, () => new Streak());
      
      orbs = [
        new Orb(colors.blue),
        new Orb(colors.green),
        new Orb(colors.indigo),
        new Orb(colors.gold),
        new Orb('rgba(255, 255, 255, 0.05)')
      ];
    };

    const drawGrid = () => {
      if (!ctx) return;
      const gridSize = isMobile ? 100 : 180;
      
      ctx.strokeStyle = 'rgba(37, 99, 235, 0.03)';
      ctx.lineWidth = 0.8;

      // Vertical warped lines
      for (let x = 0; x <= width; x += gridSize) {
        ctx.beginPath();
        for (let y = 0; y <= height; y += 10) {
          let dx = 0;
          const dist = mouseRef.current.active ? Math.sqrt((x - mouseRef.current.x)**2 + (y - mouseRef.current.y)**2) : Infinity;
          if (dist < 400) {
            const force = Math.max(0, (400 - dist) / 400);
            dx = force * 60 * Math.sin(dist * 0.015 - time * 0.04);
          }
          if (y === 0) ctx.moveTo(x + dx, y);
          else ctx.lineTo(x + dx, y);
        }
        ctx.stroke();
      }

      // Horizontal warped lines
      for (let y = 0; y <= height; y += gridSize) {
        ctx.beginPath();
        for (let x = 0; x <= width; x += 10) {
          let dy = 0;
          const dist = mouseRef.current.active ? Math.sqrt((x - mouseRef.current.x)**2 + (y - mouseRef.current.y)**2) : Infinity;
          if (dist < 400) {
            const force = Math.max(0, (400 - dist) / 400);
            dy = force * 60 * Math.sin(dist * 0.015 - time * 0.04);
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

      // Draw Neural connections
      nodes.forEach((node, i) => {
        node.update();
        node.draw();
        
        for (let j = i + 1; j < nodes.length; j++) {
          const dist = Math.sqrt((node.x - nodes[j].x)**2 + (node.y - nodes[j].y)**2);
          if (dist < 200) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(37, 99, 235, ${0.12 * (1 - dist / 200)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      });

      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Mouse Glow
      if (mouseRef.current.active) {
        const grad = ctx.createRadialGradient(
          mouseRef.current.x, mouseRef.current.y, 0,
          mouseRef.current.x, mouseRef.current.y, 350
        );
        grad.addColorStop(0, 'rgba(16, 185, 129, 0.04)');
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
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] brightness-90 contrast-125" />
    </div>
  );
}
