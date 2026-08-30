"use client";

import { motion, type Variants } from "framer-motion";
import { useMotion } from "@/components/providers/reduced-motion";

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  /** Vertical offset to travel from (px). */
  y?: number;
  /** Stagger delay (s). */
  delay?: number;
  /** Animation duration (s). */
  duration?: number;
  as?: "div" | "section" | "li" | "span" | "p";
  once?: boolean;
};

/** Scroll-into-view reveal. Collapses to an instant fade-in (no transform) under reduced motion. */
export function Reveal({
  children,
  className,
  y = 28,
  delay = 0,
  duration = 0.8,
  as = "div",
  once = true,
}: RevealProps) {
  const { reducedMotion } = useMotion();
  const MotionTag = motion[as];

  const variants: Variants = {
    hidden: { opacity: 0, y: reducedMotion ? 0 : y },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: reducedMotion ? 0.001 : duration, ease: EASE, delay },
    },
  };

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={{ once, margin: "-10% 0px -10% 0px" }}
    >
      {children}
    </MotionTag>
  );
}
