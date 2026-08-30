"use client";

import { useId } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useMotion } from "@/components/providers/reduced-motion";
import { cn } from "@/lib/utils";

const EASE = [0.16, 1, 0.3, 1] as const;

type ExpandableCardProps = {
  index?: string;
  title: string;
  teaser?: string;
  body: string;
  open: boolean;
  onToggle: () => void;
  scheme?: "ink" | "bone";
  className?: string;
};

/**
 * Accessible disclosure card (the "box with dropdown description").
 * Built on a real button + aria-expanded + region so it works with keyboard and
 * screen readers; the height/opacity reveal collapses to an instant toggle under
 * reduced motion. Flags `data-cursor="expand"` for the custom cursor's "+" state.
 */
export function ExpandableCard({
  index,
  title,
  teaser,
  body,
  open,
  onToggle,
  scheme = "bone",
  className,
}: ExpandableCardProps) {
  const { reducedMotion } = useMotion();
  const regionId = useId();
  const buttonId = useId();

  const isInk = scheme === "ink";
  const surface = isInk
    ? "bg-ink-soft border-ink-line hover:border-brass/50"
    : "bg-bone-soft border-bone-line hover:border-brass/60";
  const titleColor = isInk ? "text-bone" : "text-ink";
  const teaserColor = isInk ? "text-bone-muted" : "text-ink-muted";
  const bodyColor = isInk ? "text-bone-text/85" : "text-ink/80";

  return (
    <div
      className={cn(
        "group rounded-xl border transition-colors duration-200",
        surface,
        open && "border-brass/70",
        className,
      )}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={regionId}
          data-cursor="expand"
          className="flex w-full cursor-pointer items-start gap-4 p-6 text-left md:p-7"
        >
          <span className="flex-1">
            {index && (
              <span
                className={cn(
                  "font-label mb-2 block text-[11px]",
                  isInk ? "text-brass" : "text-brass-deep",
                )}
              >
                {index}
              </span>
            )}
            <span className={cn("font-display block text-xl leading-snug md:text-2xl", titleColor)}>
              {title}
            </span>
            {teaser && !open && (
              <span className={cn("mt-2 block text-sm leading-relaxed", teaserColor)}>
                {teaser}
              </span>
            )}
          </span>
          <span
            aria-hidden="true"
            className={cn(
              "mt-1 grid h-8 w-8 shrink-0 place-items-center rounded-full border transition-transform duration-300",
              isInk ? "border-bone/25" : "border-ink/20",
              open && "rotate-45",
            )}
          >
            <Plus className={cn("h-4 w-4", isInk ? "text-bone" : "text-ink")} strokeWidth={1.5} />
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={regionId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              duration: reducedMotion ? 0.001 : 0.5,
              ease: EASE,
              opacity: { duration: reducedMotion ? 0.001 : 0.3 },
            }}
            className="overflow-hidden"
          >
            <p className={cn("px-6 pb-7 text-base leading-relaxed md:px-7", bodyColor)}>{body}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
