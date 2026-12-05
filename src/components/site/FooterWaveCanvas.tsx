import { useEffect, useRef } from "react";

interface StarNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: string;
}

/**
 * Animated multi-ribbon wave and constellation backdrop for the site footer.
 * Renders indigo, emerald, and intersecting golden-amber waves with traveling
 * luminous nodes at 60fps on a HiDPI canvas.
 */
export function FooterWaveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    // Seed subtle constellation stars across the footer canvas
    const stars: StarNode[] = Array.from({ length: 28 }, (_, i) => ({
      x: ((i * 137.5) % 100) / 100,
      y: ((i * 73.1 + 11) % 100) / 100,
      vx: (((i % 5) - 2) * 0.000018) || 0.000012,
      vy: (((i % 3) - 1) * 0.000012) || -0.00001,
      r: 0.9 + (i % 3) * 0.45,
      color: i % 3 === 0 ? "rgba(253, 230, 138, 0.55)" : "rgba(186, 210, 255, 0.45)",
    }));

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    // Organic multi-harmonic wave functions matching the layered reference curves
    const indigoY = (x: number, t: number, baseY: number) => {
      const nx = x / Math.max(width, 1);
      return (
        baseY -
        Math.sin(nx * 4.2 + t * 0.55) * 18 -
        Math.sin(nx * 8.6 - t * 0.35 + 1.1) * 9 -
        Math.cos(nx * 2.1 + t * 0.25) * 10
      );
    };

    const tealY = (x: number, t: number, baseY: number) => {
      const nx = x / Math.max(width, 1);
      return (
        baseY -
        Math.sin(nx * 4.8 - t * 0.65 + 0.7) * 16 -
        Math.cos(nx * 7.4 + t * 0.42) * 10 -
        Math.sin(nx * 2.4 + t * 0.3) * 8
      );
    };

    const goldMainY = (x: number, t: number, baseY: number) => {
      const nx = x / Math.max(width, 1);
      return (
        baseY -
        Math.sin(nx * 5.2 + t * 0.78 + 1.8) * 18 -
        Math.sin(nx * 9.5 - t * 0.48) * 7 -
        Math.cos(nx * 2.8 + t * 0.36) * 8
      );
    };

    const goldSoftY = (x: number, t: number, baseY: number) => {
      const nx = x / Math.max(width, 1);
      return (
        baseY +
        Math.sin(nx * 4.6 - t * 0.62 + 0.4) * 13 +
        Math.cos(nx * 8.2 + t * 0.44 + 2.0) * 6
      );
    };

    const drawRibbon = (
      yFn: (x: number, t: number, baseY: number) => number,
      t: number,
      baseY: number,
      strokeStyle: string | CanvasGradient,
      lineWidth: number,
      glowColor: string,
      glowBlur: number,
      fillTopColor?: string,
      fillMidColor?: string,
    ) => {
      const step = Math.max(6, Math.floor(width / 160));
      ctx.save();

      // Optional translucent gradient fill down to the bottom of the footer
      if (fillTopColor) {
        ctx.beginPath();
        ctx.moveTo(0, yFn(0, t, baseY));
        for (let x = step; x <= width; x += step) {
          ctx.lineTo(x, yFn(x, t, baseY));
        }
        ctx.lineTo(width, yFn(width, t, baseY));
        ctx.lineTo(width, height);
        ctx.lineTo(0, height);
        ctx.closePath();

        const grad = ctx.createLinearGradient(0, baseY - 35, 0, height);
        grad.addColorStop(0, fillTopColor);
        if (fillMidColor) grad.addColorStop(0.55, fillMidColor);
        grad.addColorStop(1, "rgba(3, 8, 22, 0.05)");
        ctx.fillStyle = grad;
        ctx.fill();
      }

      // Luminous stroke
      ctx.beginPath();
      ctx.moveTo(0, yFn(0, t, baseY));
      for (let x = step; x <= width; x += step) {
        ctx.lineTo(x, yFn(x, t, baseY));
      }
      ctx.lineTo(width, yFn(width, t, baseY));
      ctx.strokeStyle = strokeStyle;
      ctx.lineWidth = lineWidth;
      ctx.shadowColor = glowColor;
      ctx.shadowBlur = glowBlur;
      ctx.stroke();

      ctx.restore();
    };

    const drawFlare = (x: number, y: number, radius: number, coreColor: string, haloColor: string) => {
      ctx.save();
      const radial = ctx.createRadialGradient(x, y, 0, x, y, radius);
      radial.addColorStop(0, "rgba(255, 255, 255, 0.98)");
      radial.addColorStop(0.22, coreColor);
      radial.addColorStop(0.55, haloColor);
      radial.addColorStop(1, "rgba(245, 184, 65, 0)");
      ctx.fillStyle = radial;
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.arc(x, y, Math.max(1.4, radius * 0.13), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const startTime = performance.now();

    const renderFrame = (now: number) => {
      if (width === 0 || height === 0) return;
      const elapsed = reducedMotion ? 1.4 : (now - startTime) / 1000;

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle architectural grid lines
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.028)";
      ctx.lineWidth = 1;
      const gridSize = 56;
      for (let gx = 0; gx < width; gx += gridSize) {
        ctx.beginPath();
        ctx.moveTo(gx + 0.5, 0);
        ctx.lineTo(gx + 0.5, height);
        ctx.stroke();
      }
      for (let gy = 0; gy < height; gy += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, gy + 0.5);
        ctx.lineTo(width, gy + 0.5);
        ctx.stroke();
      }
      ctx.restore();

      // 2. Drifting constellation nodes & delicate lines
      ctx.save();
      for (const s of stars) {
        if (!reducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          if (s.x < 0) s.x = 1;
          if (s.x > 1) s.x = 0;
          if (s.y < 0) s.y = 1;
          if (s.y > 1) s.y = 0;
        }
      }
      const maxDist = 115;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        if (!a) continue;
        const ax = a.x * width;
        const ay = a.y * height;
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          if (!b) continue;
          const bx = b.x * width;
          const by = b.y * height;
          const dist = Math.hypot(ax - bx, ay - by);
          if (dist < maxDist) {
            ctx.strokeStyle = `rgba(180, 198, 230, ${(1 - dist / maxDist) * 0.14})`;
            ctx.lineWidth = 0.65;
            ctx.beginPath();
            ctx.moveTo(ax, ay);
            ctx.lineTo(bx, by);
            ctx.stroke();
          }
        }
        ctx.fillStyle = a.color;
        ctx.beginPath();
        ctx.arc(ax, ay, a.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Wave vertical anchor region (bottom ~140px of the footer)
      const waveZoneTop = Math.max(height - 135, height * 0.56);
      const indigoBase = waveZoneTop + 18;
      const tealBase = waveZoneTop + 34;
      const goldMainBase = waveZoneTop + 52;
      const goldSoftBase = waveZoneTop + 64;

      // Subtle hairline divider right behind the golden waves (seen in reference)
      ctx.save();
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(width * 0.08, goldMainBase + 6);
      ctx.lineTo(width * 0.92, goldMainBase + 6);
      ctx.stroke();
      ctx.restore();

      // 3. Back deep indigo/royal wave
      drawRibbon(
        indigoY,
        elapsed,
        indigoBase,
        "rgba(67, 97, 238, 0.42)",
        1.1,
        "rgba(67, 97, 238, 0.35)",
        8,
        "rgba(25, 39, 128, 0.40)",
        "rgba(15, 23, 72, 0.18)",
      );

      // 4. Middle emerald/teal glowing wave
      const tealGrad = ctx.createLinearGradient(0, 0, width, 0);
      tealGrad.addColorStop(0, "rgba(16, 185, 129, 0.35)");
      tealGrad.addColorStop(0.35, "rgba(20, 184, 166, 0.85)");
      tealGrad.addColorStop(0.7, "rgba(52, 211, 153, 0.9)");
      tealGrad.addColorStop(1, "rgba(16, 185, 129, 0.4)");

      drawRibbon(
        tealY,
        elapsed,
        tealBase,
        tealGrad,
        1.5,
        "rgba(16, 185, 129, 0.55)",
        12,
        "rgba(16, 185, 129, 0.22)",
        "rgba(6, 78, 59, 0.12)",
      );

      // 5. Primary warm gold/amber glowing wave + warm bottom atmosphere
      const goldGrad = ctx.createLinearGradient(0, 0, width, 0);
      goldGrad.addColorStop(0, "rgba(245, 184, 65, 0.4)");
      goldGrad.addColorStop(0.28, "rgba(254, 240, 138, 0.95)");
      goldGrad.addColorStop(0.6, "rgba(245, 184, 65, 0.92)");
      goldGrad.addColorStop(0.88, "rgba(253, 230, 138, 0.95)");
      goldGrad.addColorStop(1, "rgba(245, 184, 65, 0.45)");

      drawRibbon(
        goldMainY,
        elapsed,
        goldMainBase,
        goldGrad,
        1.8,
        "rgba(245, 184, 65, 0.7)",
        14,
        "rgba(217, 165, 67, 0.34)",
        "rgba(120, 88, 28, 0.22)",
      );

      // 6. Secondary soft champagne/cream crossing wave
      const softGrad = ctx.createLinearGradient(0, 0, width, 0);
      softGrad.addColorStop(0, "rgba(254, 243, 199, 0.15)");
      softGrad.addColorStop(0.35, "rgba(254, 243, 199, 0.65)");
      softGrad.addColorStop(0.75, "rgba(253, 230, 138, 0.55)");
      softGrad.addColorStop(1, "rgba(254, 243, 199, 0.2)");

      drawRibbon(
        goldSoftY,
        elapsed,
        goldSoftBase,
        softGrad,
        1.0,
        "rgba(254, 243, 199, 0.4)",
        8,
        "rgba(180, 138, 55, 0.14)",
      );

      // 7. Traveling luminous light flares riding smoothly along the gold & teal waves
      const goldFlareNorms = [0.12, 0.3, 0.43, 0.6, 0.89];
      for (const [i, baseNorm] of goldFlareNorms.entries()) {
        const speed = 0.016 + (i % 2) * 0.006;
        const nx = (baseNorm + elapsed * speed) % 1;
        const fx = nx * width;
        const fy = goldMainY(fx, elapsed, goldMainBase);
        const pulse = 1 + 0.18 * Math.sin(elapsed * 2.2 + i * 1.4);
        drawFlare(fx, fy, (11 + (i % 3) * 2.5) * pulse, "rgba(254, 240, 138, 0.9)", "rgba(245, 158, 11, 0.28)");
      }

      const softFlareNorms = [0.27, 0.91];
      for (const baseNorm of softFlareNorms) {
        const nx = (baseNorm - elapsed * 0.014 + 10) % 1;
        const fx = nx * width;
        const fy = goldSoftY(fx, elapsed, goldSoftBase);
        drawFlare(fx, fy, 11, "rgba(254, 243, 199, 0.85)", "rgba(245, 184, 65, 0.22)");
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    if (reducedMotion) {
      renderFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(renderFrame);
    }

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
