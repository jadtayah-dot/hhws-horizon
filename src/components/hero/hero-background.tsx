"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/providers/reduced-motion";

/**
 * Generated "video-like" hero background: a slow data-field of drifting nodes
 * connected by faint lines, over gentle plotted baselines — evoking data
 * storytelling without any video asset. Muted, calm, performance-budgeted.
 *
 * Reduced motion → a single static frame is painted and the loop never starts.
 * The canvas also pauses when the document is hidden (offscreen-friendly).
 */
export function HeroBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { reducedMotion } = useMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    const NODE_COUNT = 64;
    const MAX_DIST = 150;
    const LINK = "90, 150, 205"; // blue link
    const BASE = "60, 120, 165"; // steel-blue baseline
    const NODE_A = "194, 161, 77"; // brass
    const NODE_B = "120, 180, 230"; // light blue

    type Node = { x: number; y: number; vx: number; vy: number; r: number };
    let nodes: Node[] = [];

    const seedNodes = () => {
      nodes = Array.from({ length: NODE_COUNT }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        r: Math.random() * 1.4 + 0.6,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (nodes.length === 0) seedNodes();
    };

    let t = 0;
    const draw = (animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Plotted baselines — gentle data waves.
      const lines = 3;
      for (let l = 0; l < lines; l++) {
        const baseY = height * (0.55 + l * 0.13);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 14) {
          const y =
            baseY +
            Math.sin(x * 0.006 + t * 0.4 + l * 1.3) * 16 +
            Math.sin(x * 0.013 + t * 0.25) * 8;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${BASE}, ${0.16 - l * 0.03})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Node network.
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (animate) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const dx = n.x - m.x;
          const dy = n.y - m.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MAX_DIST) {
            const a = (1 - dist / MAX_DIST) * 0.26;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(m.x, m.y);
            ctx.strokeStyle = `rgba(${LINK}, ${a})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      // Nodes on top — alternating brass + light-blue for multiple shades.
      nodes.forEach((n, i) => {
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 3 === 0 ? `rgba(${NODE_A}, 0.6)` : `rgba(${NODE_B}, 0.5)`;
        ctx.fill();
      });
    };

    resize();

    let raf = 0;
    let running = false;
    const loop = () => {
      t += 0.016;
      draw(true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (running) return;
      running = true;
      raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else if (!reducedMotion) start();
    };

    const onResize = () => resize();
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    if (reducedMotion) {
      draw(false); // single static frame, no loop
    } else {
      start();
    }

    return () => {
      stop();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
