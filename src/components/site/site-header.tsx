"use client";

import { useEffect, useState } from "react";
import { TabNav } from "@/components/nav/tab-nav";
import type { TabId } from "@/lib/tabs";
import { cn } from "@/lib/utils";

export function SiteHeader({
  active,
  onChange,
}: {
  active: TabId;
  onChange: (id: TabId) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  // Solid bar except over the ink hero at the very top — keeps nav text AA-legible
  // regardless of the (light or dark) panel scrolling beneath it.
  const solid = scrolled || active !== "overview";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[var(--z-nav)] px-3 pt-3 md:px-4 md:pt-4 print:hidden">
      <div
        className={cn(
          "mx-auto flex max-w-7xl items-center gap-3 rounded-2xl border px-3 py-2 transition-colors duration-300 md:gap-6 md:px-4",
          solid
            ? "border-ink-line bg-ink/90 backdrop-blur-xl"
            : "border-transparent bg-ink/30 backdrop-blur-md",
        )}
      >
        <button
          type="button"
          onClick={() => onChange("overview")}
          data-cursor="link"
          className="flex shrink-0 cursor-pointer items-center gap-2"
          aria-label="HHWS Horizon — go to Overview"
        >
          <span className="grid h-7 w-7 place-items-center rounded-md bg-brass font-display text-sm font-semibold text-ink">
            H
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-sm font-semibold text-bone">Horizon</span>
            <span className="font-label text-[8px] text-bone-muted">HHWS · HBKU</span>
          </span>
        </button>

        <nav aria-label="Primary" className="min-w-0 flex-1">
          <TabNav active={active} onChange={onChange} />
        </nav>
      </div>
    </header>
  );
}
