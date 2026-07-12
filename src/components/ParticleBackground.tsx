"use client";

import React, { useEffect, useRef } from 'react';

const PARTICLE_COUNT = 2500;
const REPULSION_RADIUS = 150;
const REPULSION_STRENGTH = 1.5;
const SPRING_STRENGTH = 0.015;
const DAMPING = 0.92;
const BASE_SIZE = 2;
const NOISE_SPEED = 0.0005;
const NOISE_AMPLITUDE = 8;

class Particle {
  x: number;
  y: number;
  ox: number;
  oy: number;
  vx: number;
  vy: number;
  size: number;
  phaseX: number;
  phaseY: number;

  constructor(x: number, y: number, size: number) {
    this.x = x;
    this.y = y;
    this.ox = x;
    this.oy = y;
    this.vx = 0;
    this.vy = 0;
    this.size = size;
    this.phaseX = Math.random() * Math.PI * 2;
    this.phaseY = Math.random() * Math.PI * 2;
  }

  update(mouseX: number, mouseY: number, time: number) {
   
    const dx = this.x - mouseX;
    const dy = this.y - mouseY;
    const distSq = dx * dx + dy * dy;

    if (distSq < REPULSION_RADIUS * REPULSION_RADIUS && mouseX !== -1000) {
      const dist = Math.sqrt(distSq);
     
      const force = (REPULSION_RADIUS - dist) / REPULSION_RADIUS; 
      const angle = Math.atan2(dy, dx);
      
      this.vx += Math.cos(angle) * force * REPULSION_STRENGTH;
      this.vy += Math.sin(angle) * force * REPULSION_STRENGTH;
    }

    const targetX = this.ox + Math.sin(time * NOISE_SPEED + this.phaseX) * NOISE_AMPLITUDE;
    const targetY = this.oy + Math.cos(time * NOISE_SPEED + this.phaseY) * NOISE_AMPLITUDE;

    this.vx += (targetX - this.x) * SPRING_STRENGTH;
    this.vy += (targetY - this.y) * SPRING_STRENGTH;

    this.vx *= DAMPING;
    this.vy *= DAMPING;

    this.x += this.vx;
    this.y += this.vy;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }
}

export default function ParticleBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    let width = 0;
    let height = 0;

    let mouseX = -1000;
    let mouseY = -1000;

    const initParticles = () => {
      particles = [];
     
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const x = Math.random() * width;
        const y = Math.random() * height;
        const size = BASE_SIZE * (0.5 + Math.random() * 0.5);
        particles.push(new Particle(x, y, size));
      }
    };

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;

      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.scale(dpr, dpr);
      
      initParticles();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleMouseLeave = () => {
      mouseX = -1000;
      mouseY = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);
    
    handleResize();

    const render = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      ctx.fillStyle = isDark ? 'rgba(255, 255, 255, 0.4)' : 'rgba(0, 0, 0, 0.4)';

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.update(mouseX, mouseY, time);
        p.draw(ctx);
      }

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100vw',
        height: '100vh',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
