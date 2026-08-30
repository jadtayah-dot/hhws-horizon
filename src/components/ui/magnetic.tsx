"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMotion } from "@/components/providers/reduced-motion";
import { cn } from "@/lib/utils";

type MagneticProps = {
  children: React.ReactNode;
  className?: string;
  /** Pull strength (0–1 of the offset from centre). */
  strength?: number;
  cursor?: "link" | "view" | "expand";
  cursorLabel?: string;
};

/**
 * Wraps an interactive element so it nudges toward the pointer on hover (desktop).
 * Also flags itself for the custom cursor's magnetic snap + context state.
 * No-op (plain wrapper) under reduced motion / touch.
 */
export function Magnetic({
  children,
  className,
  strength = 0.35,
  cursor = "link",
  cursorLabel,
}: MagneticProps) {
  const { motionOk } = useMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 15, mass: 0.3 });
  const sy = useSpring(y, { stiffness: 180, damping: 15, mass: 0.3 });

  if (!motionOk) {
    return <span className={cn("inline-block", className)}>{children}</span>;
  }

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    x.set((e.clientX - cx) * strength);
    y.set((e.clientY - cy) * strength);
  };
  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.span
      ref={ref}
      data-cursor={cursor}
      data-cursor-snap=""
      data-cursor-label={cursorLabel}
      className={cn("inline-block will-change-transform", className)}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      {children}
    </motion.span>
  );
}
