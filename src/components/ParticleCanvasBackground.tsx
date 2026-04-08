'use client';

import * as React from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
};

const COUNT = 60;
const CONN = 130;
const MOUSE_R = 180;

/**
 * Fixed full-screen canvas: moving particles, neighbor links, mouse repulsion, theme-aware `--green`.
 * @returns Canvas layer intended behind `relative z-10` content.
 */
export function ParticleCanvasBackground() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);

  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return;
    }

    const surface = canvas;
    const context = ctx;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let mouseX = -1000;
    let mouseY = -1000;
    let particles: Particle[] = [];

    function getColor() {
      return getComputedStyle(document.documentElement)
        .getPropertyValue('--green')
        .trim();
    }

    let color = getColor();

    function resize() {
      const w = window.innerWidth;
      const h = window.innerHeight;
      surface.width = w;
      surface.height = h;
      width = w;
      height = h;
    }

    function createParticles() {
      particles = [];
      for (let i = 0; i < COUNT; i += 1) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.4,
          size: Math.random() * 1.5 + 0.5,
        });
      }
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (p === undefined) {
          continue;
        }
        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const dist = Math.hypot(dx, dy);
        if (dist < MOUSE_R && dist > 1e-6) {
          const force = (MOUSE_R - dist) / MOUSE_R;
          p.vx += (dx / dist) * force * 0.6;
          p.vy += (dy / dist) * force * 0.6;
        }
        p.vx *= 0.98;
        p.vy *= 0.98;
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) {
          p.x = width;
        }
        if (p.x > width) {
          p.x = 0;
        }
        if (p.y < 0) {
          p.y = height;
        }
        if (p.y > height) {
          p.y = 0;
        }

        context.beginPath();
        context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        context.fillStyle = color;
        context.fill();

        for (let j = i + 1; j < particles.length; j += 1) {
          const p2 = particles[j];
          if (p2 === undefined) {
            continue;
          }
          const cdx = p.x - p2.x;
          const cdy = p.y - p2.y;
          const cdist = Math.hypot(cdx, cdy);
          if (cdist < CONN) {
            context.beginPath();
            context.moveTo(p.x, p.y);
            context.lineTo(p2.x, p2.y);
            context.strokeStyle = color;
            context.globalAlpha = (1 - cdist / CONN) * 0.2;
            context.lineWidth = 0.5;
            context.stroke();
            context.globalAlpha = 1;
          }
        }
      }
      rafId = requestAnimationFrame(draw);
    }

    function onMouseMove(e: MouseEvent) {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }

    function onMouseLeave() {
      mouseX = -1000;
      mouseY = -1000;
    }

    function onResize() {
      resize();
      createParticles();
    }

    const observer = new MutationObserver(() => {
      color = getColor();
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    });

    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('resize', onResize);

    resize();
    createParticles();
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('resize', onResize);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="particle-canvas"
      className="pointer-events-none fixed inset-0 z-0 opacity-(--canvas-opacity)"
      aria-hidden
    />
  );
}
