"use client";

import { useEffect, useRef } from "react";

interface Dot {
  x: number;
  y: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  accent: boolean;
}

export function HeroDots() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let width = 0;
    let height = 0;
    let lastWidth = 0;
    let dots: Dot[] = [];
    let rafId: number | null = null;

    function setup() {
      if (!canvas || !ctx) return;
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (!w || !h) return;
      if (w === lastWidth && dots.length > 0) return;
      lastWidth = w;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = w;
      height = h;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const gap = w < 640 ? 24 : 26;
      dots = [];
      for (let x = gap / 2; x < width; x += gap) {
        for (let y = gap / 2; y < height; y += gap) {
          dots.push({
            x,
            y,
            baseAlpha: Math.random() * 0.16 + 0.05,
            phase: Math.random() * Math.PI * 2,
            speed: 0.014 + Math.random() * 0.018,
            accent: Math.random() < 0.08,
          });
        }
      }

      if (reduceMotion) render(false);
    }

    function render(animate: boolean) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        if (animate) d.phase += d.speed;
        const pulse = (Math.sin(d.phase) + 1) / 2;
        const alpha = d.baseAlpha * (0.55 + 0.65 * pulse);
        const fadeBottom = Math.max(0, 1 - (d.y / height) * 1.15);

        ctx.fillStyle = d.accent
          ? `rgba(36, 0, 255, ${alpha * fadeBottom * 1.25})`
          : `rgba(23, 23, 23, ${alpha * fadeBottom * 1.3})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, 1.25, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop() {
      render(true);
      rafId = requestAnimationFrame(loop);
    }

    function start() {
      if (!reduceMotion && rafId === null) loop();
    }

    function stop() {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    const onVisibility = () => (document.hidden ? stop() : start());
    document.addEventListener("visibilitychange", onVisibility);

    let resizeTimer: ReturnType<typeof setTimeout>;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(setup, 150);
    };
    window.addEventListener("resize", onResize);

    setup();
    start();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimer);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-[520px] overflow-hidden pointer-events-none z-0"
    >
      <canvas ref={canvasRef} className="w-full h-full opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#fafafa]" />
    </div>
  );
}
