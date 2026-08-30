"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Hero } from "@/components/sections/hero";
import { About } from "@/components/sections/about";
import { Organizers } from "@/components/sections/organizers";
import { Agenda } from "@/components/sections/agenda";
import { Speakers } from "@/components/sections/speakers";
import { Horizon2025 } from "@/components/sections/horizon-2025";
import { Nominate } from "@/components/sections/nominate";
import { Practical } from "@/components/sections/practical";
import { useMotion } from "@/components/providers/reduced-motion";
import { useLenis } from "@/components/providers/lenis-provider";
import { DEFAULT_TAB, isTabId, type TabId } from "@/lib/tabs";

const EASE = [0.16, 1, 0.3, 1] as const;

export function SiteShell() {
  const { reducedMotion } = useMotion();
  const { scrollTo } = useLenis();
  const [active, setActive] = useState<TabId>(DEFAULT_TAB);
  // Avoid animating the very first hash-sync so a deep link lands cleanly.
  const firstSync = useRef(true);

  // Deep-linking: sync from the URL hash on mount + on back/forward.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.replace("#", "");
      if (isTabId(id)) setActive(id);
      else setActive(DEFAULT_TAB);
    };
    fromHash();
    window.addEventListener("popstate", fromHash);
    window.addEventListener("hashchange", fromHash);
    return () => {
      window.removeEventListener("popstate", fromHash);
      window.removeEventListener("hashchange", fromHash);
    };
  }, []);

  const navigate = useCallback(
    (id: TabId) => {
      setActive(id);
      if (typeof window !== "undefined") {
        if (window.location.hash !== `#${id}`) {
          window.history.pushState(null, "", `#${id}`);
        }
        // Each panel starts at the top.
        scrollTo(0, { immediate: true });
        window.scrollTo(0, 0);
      }
    },
    [scrollTo],
  );

  // After the first programmatic/hash change, future panel swaps animate.
  useEffect(() => {
    firstSync.current = false;
  }, [active]);

  return (
    <>
      <SiteHeader active={active} onChange={navigate} />

      <main id="main" className="min-h-screen">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            role="tabpanel"
            id={`panel-${active}`}
            aria-labelledby={`tab-${active}`}
            tabIndex={0}
            initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reducedMotion ? 0.001 : 0.5, ease: EASE }}
            className="outline-none"
          >
            {renderPanel(active, navigate)}
          </motion.div>
        </AnimatePresence>
      </main>

      <SiteFooter onNavigate={navigate} />
    </>
  );
}

function renderPanel(active: TabId, navigate: (id: TabId) => void) {
  switch (active) {
    case "overview":
      return <Hero onNavigate={navigate} />;
    case "about":
      return <About />;
    case "organizers":
      return <Organizers />;
    case "agenda":
      return <Agenda />;
    case "speakers":
      return <Speakers onNavigate={navigate} />;
    case "horizon-2025":
      return <Horizon2025 />;
    case "nominate":
      return <Nominate />;
    case "practical":
      return <Practical />;
    default:
      return null;
  }
}
