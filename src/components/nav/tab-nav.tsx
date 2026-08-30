"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { TABS, type TabId } from "@/lib/tabs";
import { useMotion } from "@/components/providers/reduced-motion";
import { cn } from "@/lib/utils";

type TabNavProps = {
  active: TabId;
  onChange: (id: TabId) => void;
  /** Visual scheme — light text over the ink hero, etc. */
  variant?: "bar";
};

/**
 * Primary navigation as an accessible, animated tablist.
 * - WAI-ARIA tabs pattern: roving tabindex, arrow/Home/End keys, aria-selected.
 * - A shared-layout `layoutId` indicator morphs under the active tab.
 * - Deep-linking + panel wiring handled by the parent shell.
 */
export function TabNav({ active, onChange }: TabNavProps) {
  const { reducedMotion } = useMotion();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeIndex = TABS.findIndex((t) => t.id === active);

  const focusTab = (i: number) => {
    const idx = (i + TABS.length) % TABS.length;
    refs.current[idx]?.focus();
    onChange(TABS[idx].id);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case "ArrowRight":
      case "ArrowDown":
        e.preventDefault();
        focusTab(activeIndex + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        e.preventDefault();
        focusTab(activeIndex - 1);
        break;
      case "Home":
        e.preventDefault();
        focusTab(0);
        break;
      case "End":
        e.preventDefault();
        focusTab(TABS.length - 1);
        break;
    }
  };

  return (
    <div
      role="tablist"
      aria-label="Workshop sections"
      aria-orientation="horizontal"
      onKeyDown={onKeyDown}
      className="no-scrollbar -mx-1 flex max-w-full items-center gap-0.5 overflow-x-auto px-1"
    >
      {TABS.map((tab, i) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`panel-${tab.id}`}
            tabIndex={selected ? 0 : -1}
            data-cursor="link"
            onClick={() => onChange(tab.id)}
            className={cn(
              "relative shrink-0 cursor-pointer whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200",
              selected ? "text-ink" : "text-bone-muted hover:text-bone",
            )}
          >
            {selected && (
              <motion.span
                layoutId="tab-indicator"
                className="absolute inset-0 -z-10 rounded-full bg-brass"
                transition={
                  reducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 380, damping: 32 }
                }
              />
            )}
            <span className="relative">{("short" in tab && tab.short) || tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
