"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/providers/reduced-motion";

type CountUpProps = {
  to: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
};

/** Counts up to `to` when scrolled into view. Shows the final value instantly under reduced motion. */
export function CountUp({ to, suffix = "", prefix = "", duration = 1.4, className }: CountUpProps) {
  const { reducedMotion } = useMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(reducedMotion ? to : 0);
  const started = useRef(false);

  useEffect(() => {
    if (reducedMotion) {
      setVal(to);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !started.current) {
          started.current = true;
          const start = performance.now();
          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / (duration * 1000));
            const eased = 1 - Math.pow(1 - p, 3);
            setVal(Math.round(eased * to));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to, duration, reducedMotion]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {val}
      {suffix}
    </span>
  );
}
