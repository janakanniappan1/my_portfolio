import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
  glowColor: string;
  isHero: boolean;
  pulsePhase: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  alpha: number;
  color: string;
}

interface Pulse {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  progress: number;
  speed: number;
  color: string;
}

export const FullPageBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', resize);

    // Mouse tracking with fluid interpolation and smooth alpha fade
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      radius: 170,
      radiusSq: 170 * 170,
      alpha: 0,
      targetAlpha: 0,
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.targetAlpha = 1;
    };

    const handleMouseLeave = () => {
      mouse.targetAlpha = 0;
    };

    // Interactive Click Ripples
    const ripples: Ripple[] = [];
    const handleClick = (e: MouseEvent) => {
      if (ripples.length < 5) {
        ripples.push({
          x: e.clientX,
          y: e.clientY,
          radius: 8,
          alpha: 0.75,
          color: Math.random() > 0.5 ? 'rgba(79, 70, 229, ' : 'rgba(2, 132, 199, ',
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('click', handleClick);

    // Particle Setup with Rich High-Contrast Palette
    const isMobile = width < 768;
    const particleCount = isMobile ? 22 : 44;
    const particles: Particle[] = [];

    const colors = [
      { fill: 'rgba(79, 70, 229, 0.95)', glow: 'rgba(79, 70, 229, 0.28)' },   // Electric Indigo
      { fill: 'rgba(2, 132, 199, 0.95)', glow: 'rgba(2, 132, 199, 0.28)' },    // Sapphire / Sky
      { fill: 'rgba(147, 51, 234, 0.92)', glow: 'rgba(147, 51, 234, 0.25)' },  // Radiant Amethyst
      { fill: 'rgba(5, 150, 105, 0.92)', glow: 'rgba(5, 150, 105, 0.25)' },   // Vivid Emerald
    ];

    for (let i = 0; i < particleCount; i++) {
      const c = colors[i % colors.length];
      const isHero = i % 3 === 0;
      particles.push({
        x: Math.random() * (width - 40) + 20,
        y: Math.random() * (height - 40) + 20,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        radius: isHero ? Math.random() * 1.6 + 3.0 : Math.random() * 1.2 + 2.0,
        color: c.fill,
        glowColor: c.glow,
        isHero,
        pulsePhase: Math.random() * Math.PI * 2,
      });
    }

    const pulses: Pulse[] = [];
    let pulseCooldown = 0;
    let time = 0;

    const maxDist = isMobile ? 120 : 155;

    // High performance 60-120 FPS animation loop with anti-flicker distance fading
    const render = () => {
      time += 0.015;

      // Smooth mouse lerp & alpha fade
      mouse.x += (mouse.targetX - mouse.x) * 0.12;
      mouse.y += (mouse.targetY - mouse.y) * 0.12;
      mouse.alpha += (mouse.targetAlpha - mouse.alpha) * 0.1;

      ctx.clearRect(0, 0, width, height);

      // 1. Mouse Luminous Spotlight Torch
      if (mouse.alpha > 0.01) {
        const mouseGlow = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          10,
          mouse.x,
          mouse.y,
          mouse.radius
        );
        mouseGlow.addColorStop(0, `rgba(99, 102, 241, ${0.22 * mouse.alpha})`);
        mouseGlow.addColorStop(0.5, `rgba(56, 189, 248, ${0.10 * mouse.alpha})`);
        mouseGlow.addColorStop(1, 'transparent');

        ctx.fillStyle = mouseGlow;
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, mouse.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Anti-Blink Constellation Lines with Distance-Weighted Smooth Alpha Fade (Lightly enhanced thickness)
      for (let i = 0; i < particles.length; i++) {
        const pi = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const pj = particles[j];
          const dx = pi.x - pj.x;
          const dy = pi.y - pj.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            const lineAlpha = (1 - dist / maxDist) * 0.38;
            ctx.beginPath();
            ctx.moveTo(pi.x, pi.y);
            ctx.lineTo(pj.x, pj.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${lineAlpha})`;
            ctx.lineWidth = 1.5;
            ctx.stroke();
          }
        }

        // Smooth connection to mouse cursor with gradual alpha fade
        if (mouse.alpha > 0.02) {
          const mdx = pi.x - mouse.x;
          const mdy = pi.y - mouse.y;
          const mdist = Math.sqrt(mdx * mdx + mdy * mdy);

          if (mdist < mouse.radius) {
            const mouseLineAlpha = (1 - mdist / mouse.radius) * 0.42 * mouse.alpha;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(pi.x, pi.y);
            ctx.strokeStyle = `rgba(79, 70, 229, ${mouseLineAlpha})`;
            ctx.lineWidth = 1.65;
            ctx.stroke();
          }
        }
      }

      // 3. Active Synapse Energy Pulses
      pulseCooldown++;
      if (pulseCooldown > 45 && pulses.length < 5) {
        pulseCooldown = 0;
        const i = Math.floor(Math.random() * particles.length);
        for (let j = 0; j < particles.length; j++) {
          if (i === j) continue;
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < maxDist) {
            pulses.push({
              fromX: particles[i].x,
              fromY: particles[i].y,
              toX: particles[j].x,
              toY: particles[j].y,
              progress: 0,
              speed: 0.028,
              color: particles[i].color,
            });
            break;
          }
        }
      }

      for (let k = pulses.length - 1; k >= 0; k--) {
        const p = pulses[k];
        p.progress += p.speed;
        const px = p.fromX + (p.toX - p.fromX) * p.progress;
        const py = p.fromY + (p.toY - p.fromY) * p.progress;

        // Glowing pulse head
        ctx.beginPath();
        ctx.arc(px, py, 4.2, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();

        // Trailing halo
        ctx.beginPath();
        ctx.arc(px, py, 8.5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99, 102, 241, 0.24)';
        ctx.fill();

        if (p.progress >= 1) {
          pulses.splice(k, 1);
        }
      }

      // 4. Draw Expanding Click Ripples
      for (let r = ripples.length - 1; r >= 0; r--) {
        const rip = ripples[r];
        rip.radius += 3.8;
        rip.alpha *= 0.95;

        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `${rip.color}${rip.alpha * 0.75})`;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        if (rip.alpha < 0.01 || rip.radius > 220) {
          ripples.splice(r, 1);
        }
      }

      // 5. Update & Draw Particles with Soft Wall Bounce
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Smooth fluid mouse repulsion
        if (mouse.alpha > 0.05) {
          const dx = mouse.x - p.x;
          const dy = mouse.y - p.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < mouse.radius && dist > 1) {
            const force = (mouse.radius - dist) / mouse.radius;
            const easeForce = force * force * 2.2 * mouse.alpha;
            p.x -= (dx / dist) * easeForce;
            p.y -= (dy / dist) * easeForce;
          }
        }

        // Float movement
        p.x += p.vx;
        p.y += p.vy;

        // Soft Boundary Bounce
        if (p.x < 15) {
          p.x = 15;
          p.vx = Math.abs(p.vx);
        } else if (p.x > width - 15) {
          p.x = width - 15;
          p.vx = -Math.abs(p.vx);
        }

        if (p.y < 15) {
          p.y = 15;
          p.vy = Math.abs(p.vy);
        } else if (p.y > height - 15) {
          p.y = height - 15;
          p.vy = -Math.abs(p.vy);
        }

        // Dynamic pulsing radius
        const dynamicRadius = p.radius + Math.sin(time * 2 + p.pulsePhase) * 0.6;

        // Outer soft glow halo
        ctx.beginPath();
        ctx.arc(p.x, p.y, dynamicRadius * (p.isHero ? 3.2 : 2.4), 0, Math.PI * 2);
        ctx.fillStyle = p.glowColor;
        ctx.fill();

        // Core solid vibrant particle
        ctx.beginPath();
        ctx.arc(p.x, p.y, dynamicRadius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{ transform: 'translate3d(0,0,0)', willChange: 'transform' }}
    >
      {/* Dynamic Vibrant Multi-Layer Aurora Mesh Gradients */}
      <div
        className="absolute -top-32 -left-32 w-[750px] h-[750px] rounded-full opacity-80 animate-pulse-soft pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(56, 189, 248, 0.16) 45%, transparent 70%)',
          transform: 'translate3d(0,0,0)',
        }}
      />
      <div
        className="absolute top-1/4 -right-32 w-[700px] h-[700px] rounded-full opacity-75 animate-float-smooth pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(168, 85, 247, 0.26) 0%, rgba(244, 63, 94, 0.14) 45%, transparent 70%)',
          transform: 'translate3d(0,0,0)',
        }}
      />
      <div
        className="absolute bottom-16 left-1/5 w-[750px] h-[750px] rounded-full opacity-70 animate-pulse-soft pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(16, 185, 129, 0.22) 0%, rgba(14, 165, 233, 0.15) 45%, transparent 70%)',
          transform: 'translate3d(0,0,0)',
        }}
      />
      <div
        className="absolute -bottom-32 right-1/4 w-[700px] h-[700px] rounded-full opacity-70 animate-float-smooth pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(99, 102, 241, 0.24) 0%, rgba(168, 85, 247, 0.14) 45%, transparent 70%)',
          transform: 'translate3d(0,0,0)',
        }}
      />

      {/* Architectural Dot Grid Overlay */}
      <div className="absolute inset-0 bg-dots-light opacity-45 pointer-events-none" />

      {/* High-Performance Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
        style={{ transform: 'translate3d(0,0,0)', willChange: 'transform' }}
      />
    </div>
  );
};
