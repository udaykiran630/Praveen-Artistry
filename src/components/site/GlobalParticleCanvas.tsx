import { useEffect, useRef } from "react";

interface GalaxyStar {
  x: number;
  y: number;
  dirX: number;
  dirY: number;
  scrollSpeed: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  twinkleOffset: number;
  isGold: boolean;
  sparkle: boolean;
}

/**
 * Full-viewport golden & white glowing galaxy starfield rendered strictly
 * behind content and images; each star glides smoothly along its own unique
 * direction as the user scrolls the page.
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

    let targetScrollY = window.scrollY;
    let smoothScrollY = window.scrollY;

    // Deterministic seeded positions and individual 360-degree travel directions
    const starCount = 135;
    const stars: GalaxyStar[] = Array.from({ length: starCount }, (_, i) => {
      const tier = i % 10;
      const rx = ((i * 73.13 + 19.7) % 100) / 100;
      const ry = ((i * 41.89 + 7.3) % 100) / 100;
      // Pseudo-random per-star direction around 360 degrees (up, down, left, right, diagonal)
      const angle = ((i * 137.508 + 23.4) % 360) * (Math.PI / 180);
      return {
        x: rx,
        y: ry,
        dirX: Math.cos(angle),
        dirY: Math.sin(angle),
        scrollSpeed: 0.045 + (i % 6) * 0.016,
        size: tier === 0 ? 2.2 : tier < 4 ? 1.45 : 0.8 + (i % 3) * 0.2,
        baseAlpha: tier === 0 ? 0.95 : 0.45 + (i % 5) * 0.1,
        twinkleSpeed: 0.7 + (i % 7) * 0.25,
        twinkleOffset: i * 0.9,
        isGold: i % 2 === 0,
        sparkle: tier === 0 || tier === 5,
      };
    });

    const onScroll = () => {
      targetScrollY = window.scrollY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });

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
      const arm = r * 3.4;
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
      if (!reducedMotion) {
        smoothScrollY += (targetScrollY - smoothScrollY) * 0.06;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!s) continue;

        const ambientTravel = reducedMotion ? 0 : t * (1.8 + (i % 4) * 0.65);
        const travel = reducedMotion ? 0 : ambientTravel + smoothScrollY * s.scrollSpeed;
        const rawX = s.x * width + s.dirX * travel;
        const rawY = s.y * height + s.dirY * travel;
        const sx = ((rawX % width) + width) % width;
        const sy = ((rawY % height) + height) % height;

        const twinkle = reducedMotion ? 1 : 0.74 + 0.26 * Math.sin(t * s.twinkleSpeed + s.twinkleOffset);
        const alpha = Math.min(1, s.baseAlpha * twinkle);
        const rgb = s.isGold ? "251, 196, 75" : "255, 255, 255";

        if (s.size > 1.15) {
          const haloRadius = s.size * (s.sparkle ? 5.0 : 3.8);
          const halo = ctx.createRadialGradient(sx, sy, 0, sx, sy, haloRadius);
          halo.addColorStop(0, `rgba(${rgb}, ${alpha * 0.78})`);
          halo.addColorStop(0.45, `rgba(${rgb}, ${alpha * 0.24})`);
          halo.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, sy, haloRadius, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = s.sparkle ? `rgba(255, 255, 255, ${alpha})` : `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, s.size, 0, Math.PI * 2);
        ctx.fill();

        if (s.sparkle) {
          drawSparkleCross(sx, sy, s.size, `rgba(${rgb}, ${alpha * 0.8})`);
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-screen w-screen"
    />
  );
}
