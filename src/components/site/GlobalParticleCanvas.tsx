import { useEffect, useRef } from "react";

interface GalaxyStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  isGold: boolean;
  sparkle: boolean;
}

/**
 * Full-viewport twinkling golden & white glowing galaxy starfield
 * across the dark blue theme background.
 */
export function GlobalParticleCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;

    const starCount = Math.min(150, Math.max(80, Math.floor((width * height) / 12000)));
    const stars: GalaxyStar[] = Array.from({ length: starCount }, (_, i) => {
      const tier = i % 10;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.14,
        vy: (Math.random() - 0.5) * 0.12 - 0.03,
        size: tier === 0 ? 2.2 : tier < 4 ? 1.45 : 0.75 + Math.random() * 0.55,
        baseAlpha: tier === 0 ? 0.95 : 0.42 + Math.random() * 0.52,
        twinkleSpeed: 0.9 + Math.random() * 2.4,
        twinkleOffset: Math.random() * Math.PI * 2,
        isGold: i % 2 === 0,
        sparkle: tier === 0 || tier === 5,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const startTime = performance.now();

    const drawSparkleCross = (x: number, y: number, r: number, color: string) => {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.9;
      const arm = r * 3.5;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();
      ctx.restore();
    };

    const draw = (now: number) => {
      const t = reducedMotion ? 1.2 : (now - startTime) / 1000;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!s) continue;
        if (!reducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = width;
          if (s.x > width) s.x = 0;
          if (s.y < 0) s.y = height;
          if (s.y > height) s.y = 0;
        }

        const twinkle = reducedMotion ? 1 : 0.58 + 0.42 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
        const alpha = Math.min(1, s.baseAlpha * twinkle);

        const rgb = s.isGold ? "251, 196, 75" : "255, 255, 255";

        // Soft glowing radial aura around stars
        if (s.size > 1.15) {
          const haloRadius = s.size * (s.sparkle ? 5.2 : 4.0);
          const halo = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, haloRadius);
          halo.addColorStop(0, `rgba(${rgb}, ${alpha * 0.78})`);
          halo.addColorStop(0.45, `rgba(${rgb}, ${alpha * 0.25})`);
          halo.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(s.x, s.y, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        // Crisp star core (white-hot center for golden sparkle stars)
        ctx.fillStyle = s.sparkle ? `rgba(255, 255, 255, ${alpha})` : `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.sparkle) {
          drawSparkleCross(s.x, s.y, s.size, `rgba(${rgb}, ${alpha * 0.8})`);
        }

        // Faint golden & white constellation lines between nearby bright stars
        if (i < 42) {
          for (let j = i + 1; j < Math.min(stars.length, 42); j++) {
            const q = stars[j];
            if (!q) continue;
            const dist = Math.hypot(s.x - q.x, s.y - q.y);
            if (dist < 120) {
              ctx.strokeStyle =
                s.isGold || q.isGold
                  ? `rgba(251, 196, 75, ${(1 - dist / 120) * 0.09})`
                  : `rgba(255, 255, 255, ${(1 - dist / 120) * 0.06})`;
              ctx.lineWidth = 0.55;
              ctx.beginPath();
              ctx.moveTo(s.x, s.y);
              ctx.lineTo(q.x, q.y);
              ctx.stroke();
            }
          }
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 h-screen w-screen opacity-95 mix-blend-screen"
    />
  );
}
