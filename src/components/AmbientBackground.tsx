import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_IMAGES } from '../data/companyData';

interface ConstellationNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseRadius: number;
  phase: number;
  twinkleSpeed: number;
  isWarm: boolean;
  depth: number;
}

interface RippleWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  warm: boolean;
}

interface RibbonConfig {
  yRatio: number;
  amplitude: number;
  wavelength: number;
  speed: number;
  phase: number;
  width: number;
  hue: 'blue' | 'cyan' | 'orange';
}

const RIBBONS: RibbonConfig[] = [
  { yRatio: 0.22, amplitude: 54, wavelength: 0.0021, speed: 0.42, phase: 0.3, width: 1.8, hue: 'cyan' },
  { yRatio: 0.30, amplitude: 68, wavelength: 0.0017, speed: 0.34, phase: 1.6, width: 1.5, hue: 'orange' },
  { yRatio: 0.50, amplitude: 62, wavelength: 0.0019, speed: 0.38, phase: 2.9, width: 1.7, hue: 'blue' },
  { yRatio: 0.68, amplitude: 58, wavelength: 0.0023, speed: 0.46, phase: 4.1, width: 1.4, hue: 'cyan' },
  { yRatio: 0.78, amplitude: 46, wavelength: 0.0020, speed: 0.30, phase: 5.4, width: 1.5, hue: 'orange' },
];

export function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let nodes: ConstellationNode[] = [];
    const ripples: RippleWave[] = [];

    // Smooth spring-interpolated pointer & scroll states
    const targetPointer = { x: -999, y: -999, active: false };
    const smoothPointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.45, glow: 0 };
    let lastScrollY = window.scrollY;
    let scrollVelocity = 0;
    let parallaxOffset = 0;

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(82, Math.max(44, Math.floor((width * height) / 18500)));
      nodes = Array.from({ length: count }, (_, i) => {
        const depth = 0.45 + Math.random() * 0.85;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.42 * depth,
          vy: (Math.random() - 0.5) * 0.36 * depth,
          baseRadius: (1.1 + Math.random() * 1.7) * depth,
          phase: i * 0.83,
          twinkleSpeed: 1.0 + Math.random() * 1.8,
          isWarm: i % 4 === 0,
          depth,
        };
      });
    };

    const onPointerMove = (e: PointerEvent) => {
      targetPointer.x = e.clientX;
      targetPointer.y = e.clientY;
      targetPointer.active = true;
    };

    const onPointerLeave = () => {
      targetPointer.active = false;
    };

    const onPointerDown = (e: PointerEvent) => {
      ripples.push({
        x: e.clientX,
        y: e.clientY,
        radius: 10,
        maxRadius: Math.min(width, height) * 0.46,
        alpha: 0.58,
        warm: ripples.length % 2 === 1,
      });
      if (ripples.length > 6) {
        ripples.shift();
      }
    };

    const onScroll = () => {
      const currentY = window.scrollY;
      const deltaY = currentY - lastScrollY;
      lastScrollY = currentY;
      scrollVelocity = Math.max(-36, Math.min(36, scrollVelocity + deltaY * 0.14));
    };

    setup();
    window.addEventListener('resize', setup);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.addEventListener('mouseleave', onPointerLeave);
    window.addEventListener('scroll', onScroll, { passive: true });

    const startTime = performance.now();
    const linkDist = 148;
    const pointerRadius = 215;

    const render = (now: number) => {
      const t = (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      // Smooth spring interpolation for cursor spotlight & parallax
      if (targetPointer.active) {
        smoothPointer.x += (targetPointer.x - smoothPointer.x) * 0.11;
        smoothPointer.y += (targetPointer.y - smoothPointer.y) * 0.11;
        smoothPointer.glow += (1 - smoothPointer.glow) * 0.08;
      } else {
        // Gentle autonomous orbital drift when pointer is idle/outside
        const idleX = width * (0.5 + 0.28 * Math.sin(t * 0.25));
        const idleY = height * (0.45 + 0.22 * Math.cos(t * 0.31));
        smoothPointer.x += (idleX - smoothPointer.x) * 0.025;
        smoothPointer.y += (idleY - smoothPointer.y) * 0.025;
        smoothPointer.glow += (0.48 - smoothPointer.glow) * 0.04;
      }

      // Smooth scroll momentum damping & subtle backdrop depth shift
      scrollVelocity *= 0.91;
      const targetParallax = Math.max(-42, Math.min(42, (smoothPointer.x / Math.max(1, width) - 0.5) * -28));
      parallaxOffset += (targetParallax - parallaxOffset) * 0.05;
      if (backdropRef.current) {
        const yTilt = (smoothPointer.y / Math.max(1, height) - 0.5) * -18;
        backdropRef.current.style.transform = `translate3d(${parallaxOffset.toFixed(1)}px, ${yTilt.toFixed(1)}px, 0) scale(1.12)`;
      }

      // 1. Soft Bioluminescent Cursor-Following Atmospheric Halo
      if (smoothPointer.glow > 0.02) {
        const haloRadius = 310;
        const grad = ctx.createRadialGradient(
          smoothPointer.x,
          smoothPointer.y,
          0,
          smoothPointer.x,
          smoothPointer.y,
          haloRadius,
        );
        grad.addColorStop(0, `rgba(11, 99, 229, ${(0.22 * smoothPointer.glow).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(242, 101, 34, ${(0.09 * smoothPointer.glow).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(6, 13, 29, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(smoothPointer.x, smoothPointer.y, haloRadius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Cursor-Warping Flowing Silk Optical Light Ribbons
      for (const ribbon of RIBBONS) {
        const baseY = height * ribbon.yRatio;
        const grad = ctx.createLinearGradient(0, baseY - 80, width, baseY + 80);
        if (ribbon.hue === 'orange') {
          grad.addColorStop(0, 'rgba(242, 101, 34, 0)');
          grad.addColorStop(0.32, 'rgba(242, 101, 34, 0.22)');
          grad.addColorStop(0.68, 'rgba(255, 160, 100, 0.30)');
          grad.addColorStop(1, 'rgba(242, 101, 34, 0)');
        } else if (ribbon.hue === 'cyan') {
          grad.addColorStop(0, 'rgba(122, 167, 249, 0)');
          grad.addColorStop(0.35, 'rgba(122, 167, 249, 0.28)');
          grad.addColorStop(0.7, 'rgba(11, 99, 229, 0.24)');
          grad.addColorStop(1, 'rgba(122, 167, 249, 0)');
        } else {
          grad.addColorStop(0, 'rgba(0, 70, 184, 0)');
          grad.addColorStop(0.4, 'rgba(11, 99, 229, 0.30)');
          grad.addColorStop(0.75, 'rgba(122, 167, 249, 0.22)');
          grad.addColorStop(1, 'rgba(0, 70, 184, 0)');
        }

        ctx.beginPath();
        const stepX = 28;
        for (let x = -30; x <= width + 30; x += stepX) {
          const wave =
            Math.sin(x * ribbon.wavelength + t * ribbon.speed + ribbon.phase) * ribbon.amplitude +
            Math.cos(x * ribbon.wavelength * 0.52 - t * ribbon.speed * 0.72) *
              (ribbon.amplitude * 0.38);
          const diag = (x / Math.max(1, width) - 0.5) * -height * 0.18;
          let y = baseY + wave + diag - scrollVelocity * 0.7;

          // Smooth magnetic warp bending the optical light string around the cursor
          const dx = x - smoothPointer.x;
          const dy = y - smoothPointer.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 48000 && smoothPointer.glow > 0.05) {
            const dist = Math.sqrt(distSq);
            const influence = (1 - dist / 219) * (1 - dist / 219) * smoothPointer.glow;
            y += (dy >= 0 ? 1 : -1) * influence * 42;
          }

          if (x === -30) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = ribbon.width;
        ctx.stroke();
      }

      // 3. Expanding Interactive Click/Tap Shockwave Ripples
      for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
        const rip = ripples[rIdx];
        rip.radius += (rip.maxRadius - rip.radius) * 0.065 + 2.4;
        rip.alpha *= 0.945;

        if (rip.alpha < 0.015 || rip.radius >= rip.maxRadius) {
          ripples.splice(rIdx, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.radius, 0, Math.PI * 2);
        ctx.strokeStyle = rip.warm
          ? `rgba(242, 101, 34, ${rip.alpha.toFixed(3)})`
          : `rgba(122, 167, 249, ${rip.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.6;
        ctx.stroke();

        // Inner softer echo ring
        if (rip.radius > 24) {
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, rip.radius * 0.72, 0, Math.PI * 2);
          ctx.strokeStyle = rip.warm
            ? `rgba(122, 167, 249, ${(rip.alpha * 0.45).toFixed(3)})`
            : `rgba(242, 101, 34, ${(rip.alpha * 0.45).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 4. Update Interactive Constellation Nodes (Flow + Cursor Magnetism + Ripple Push + Scroll Depth)
      for (const n of nodes) {
        // Gentle organic orbital flow
        n.vx += Math.cos(t * 0.45 + n.phase) * 0.004;
        n.vy += Math.sin(t * 0.4 + n.phase) * 0.004;

        // Smooth scroll parallax impulse
        n.y -= scrollVelocity * 0.24 * n.depth;

        // Interactive cursor magnetic pull & gentle orbital swirl
        if (targetPointer.active) {
          const dx = smoothPointer.x - n.x;
          const dy = smoothPointer.y - n.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 400 && distSq < pointerRadius * pointerRadius) {
            const dist = Math.sqrt(distSq);
            const strength = (1 - dist / pointerRadius) * 0.032;
            // Subtle tangential swirl + gentle attraction
            n.vx += (dx / dist) * strength - (dy / dist) * strength * 0.35;
            n.vy += (dy / dist) * strength + (dx / dist) * strength * 0.35;
          }
        }

        // Ripple shockwave radial nudge
        for (const rip of ripples) {
          const dx = n.x - rip.x;
          const dy = n.y - rip.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (Math.abs(dist - rip.radius) < 28 && dist > 1) {
            const push = rip.alpha * 0.45;
            n.vx += (dx / dist) * push;
            n.vy += (dy / dist) * push;
          }
        }

        // Velocity damping for silky fluid motion
        n.vx *= 0.985;
        n.vy *= 0.985;
        const maxSpd = 1.65;
        const spd = Math.hypot(n.vx, n.vy);
        if (spd > maxSpd) {
          n.vx = (n.vx / spd) * maxSpd;
          n.vy = (n.vy / spd) * maxSpd;
        }

        n.x += n.vx;
        n.y += n.vy;

        // Seamless edge wrapping
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }

      // 5. Draw Dynamic Constellation Network Filaments Between Nearby Nodes & Cursor
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];

        // Node-to-node soft glowing links
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < linkDist * linkDist) {
            const dist = Math.sqrt(distSq);
            const ratio = 1 - dist / linkDist;
            const alpha = ratio * ratio * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              a.isWarm && b.isWarm
                ? `rgba(242, 101, 34, ${(alpha * 1.15).toFixed(3)})`
                : `rgba(122, 167, 249, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 0.95;
            ctx.stroke();
          }
        }

        // Luminous cursor-to-node live interactive filaments
        const pdx = a.x - smoothPointer.x;
        const pdy = a.y - smoothPointer.y;
        const pDistSq = pdx * pdx + pdy * pdy;
        if (pDistSq < pointerRadius * pointerRadius && smoothPointer.glow > 0.1) {
          const pDist = Math.sqrt(pDistSq);
          const ratio = 1 - pDist / pointerRadius;
          const alpha = ratio * 0.42 * smoothPointer.glow;
          ctx.beginPath();
          ctx.moveTo(smoothPointer.x, smoothPointer.y);
          ctx.lineTo(a.x, a.y);
          ctx.strokeStyle = a.isWarm
            ? `rgba(242, 101, 34, ${alpha.toFixed(3)})`
            : `rgba(122, 167, 249, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }

        // Draw glowing node star
        const twinkle = 0.58 + 0.42 * Math.sin(t * a.twinkleSpeed + a.phase);
        const nearBoost =
          pDistSq < pointerRadius * pointerRadius ? (1 - Math.sqrt(pDistSq) / pointerRadius) * 0.55 : 0;
        const radius = a.baseRadius * (1 + nearBoost * 0.75);
        const alpha = Math.min(1, (0.38 + nearBoost) * twinkle);

        ctx.beginPath();
        ctx.arc(a.x, a.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = a.isWarm
          ? `rgba(255, 166, 106, ${alpha.toFixed(3)})`
          : `rgba(176, 212, 255, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', setup);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('scroll', onScroll);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden select-none bg-[#060D1D]"
    >
      {/* Pointer-Parallax & Breathing Building-Free Ambient Light-Streams Layer */}
      <div
        ref={backdropRef}
        className="absolute inset-0 w-full h-full will-change-transform"
        style={{ transform: 'scale(1.12)' }}
      >
        <motion.img
          src={HERO_IMAGES.ambientStreams}
          alt=""
          referrerPolicy="no-referrer"
          animate={
            shouldReduceMotion
              ? undefined
              : {
                  opacity: [0.42, 0.54, 0.46, 0.42],
                  rotate: [0, 1.4, -1.1, 0],
                }
          }
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-full h-full object-cover object-center will-change-transform"
        />
      </div>

      {/* Drifting Liquid Aurora Orbs Refracting Behind Every Frosted Glass Panel */}
      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ['-10%', '14%', '-4%', '-10%'],
                y: ['-6%', '12%', '4%', '-6%'],
                scale: [1, 1.2, 0.94, 1],
              }
        }
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-24 -left-24 w-[540px] h-[540px] rounded-full bg-[#0046B8]/32 blur-[130px] will-change-transform"
      />

      <motion.div
        animate={
          shouldReduceMotion
            ? undefined
            : {
                x: ['12%', '-14%', '6%', '12%'],
                y: ['8%', '-12%', '5%', '8%'],
                scale: [1.06, 0.9, 1.18, 1.06],
              }
        }
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-120px] right-[-80px] w-[500px] h-[500px] rounded-full bg-[#F26522]/24 blur-[140px] will-change-transform"
      />

      {/* Interactive 60fps Neural Constellation, Cursor-Warping Ribbons & Click-Ripple Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />

      {/* Subtle Contrast Veil Preserving Crisp Foreground Typography */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#060D1D]/45 via-[#060D1D]/22 to-[#060D1D]/58" />
    </div>
  );
}
