"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useMotion } from "@/components/providers/reduced-motion";

/** A thin, persistent scroll-progress indicator (brass hairline). */
export function ScrollProgress() {
  const { reducedMotion } = useMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: reducedMotion ? 1000 : 120,
    damping: reducedMotion ? 100 : 28,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-[var(--z-nav)] h-[2px] origin-left bg-brass print:hidden"
      style={{ scaleX }}
    />
  );
}
