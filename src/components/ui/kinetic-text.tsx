"use client";

import { motion } from "framer-motion";
import { useMotion } from "@/components/providers/reduced-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type KineticTextProps = {
  text: string;
  className?: string;
  /** Per-word stagger (s). */
  stagger?: number;
  /** Delay before the first word (s). */
  delay?: number;
  /** Render words that should be emphasised (matched verbatim) in brass italic. */
  emphasize?: string[];
};

/**
 * Per-word kinetic reveal for display headlines: each word rises out of an
 * overflow-clipped line. Under reduced motion the words simply appear.
 */
export function KineticText({
  text,
  className,
  stagger = 0.06,
  delay = 0.1,
  emphasize = [],
}: KineticTextProps) {
  const { reducedMotion } = useMotion();
  const words = text.split(" ");
  const emph = new Set(emphasize.map((w) => w.toLowerCase()));

  if (reducedMotion) {
    return (
      <span className={className}>
        {words.map((w, i) => (
          <span key={i} className={emph.has(w.toLowerCase()) ? "italic text-brass-light" : ""}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </span>
    );
  }

  return (
    <span className={cn("inline", className)}>
      {/* Readable name for assistive tech; the animated words below are decorative. */}
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="inline-block overflow-hidden align-baseline pb-[0.12em]"
        >
          <motion.span
            className={cn(
              "inline-block will-change-transform",
              emph.has(word.toLowerCase()) && "italic text-brass-light",
            )}
            initial={{ y: "110%" }}
            animate={{ y: "0%" }}
            transition={{ duration: 0.9, ease: EASE, delay: delay + i * stagger }}
          >
            {word}
          </motion.span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </span>
  );
}
