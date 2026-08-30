"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import { useMotion } from "./reduced-motion";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";

type ScrollTo = (
  target: number | string | HTMLElement,
  opts?: { offset?: number; immediate?: boolean },
) => void;

const LenisContext = createContext<{ scrollTo: ScrollTo }>({
  scrollTo: () => {},
});

/**
 * Smooth inertial scrolling via Lenis, wired into GSAP ScrollTrigger.
 * Disabled entirely under reduced-motion (native scroll) — the off-switch the brief requires.
 */
export function LenisProvider({ children }: { children: React.ReactNode }) {
  const { reducedMotion } = useMotion();
  const lenisRef = useRef<Lenis | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    registerGsap();

    if (reducedMotion) {
      // Reduced motion: no smooth scroll. Make sure any prior instance is gone.
      lenisRef.current?.destroy();
      lenisRef.current = null;
      setReady(false);
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;
    setReady(true);

    // Drive Lenis from GSAP's ticker and keep ScrollTrigger in sync.
    lenis.on("scroll", ScrollTrigger.update);
    // gsap ticker provides time in seconds; Lenis wants milliseconds.
    const onRaf = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(onRaf);
    gsap.ticker.lagSmoothing(0);

    // Recompute Lenis's scroll limit whenever the page height changes — tab
    // swaps, image loads, accordions, adding form rows, etc. Without this, Lenis
    // keeps the height it measured at init and caps scrolling ~1 screen short.
    const recalc = () => {
      lenis.resize();
      ScrollTrigger.refresh();
    };
    const ro = new ResizeObserver(() => lenis.resize());
    ro.observe(document.body);
    if (document.documentElement) ro.observe(document.documentElement);
    window.addEventListener("load", recalc);
    // A few delayed recalcs catch late layout (fonts, images, transitions).
    const t1 = window.setTimeout(recalc, 300);
    const t2 = window.setTimeout(recalc, 1200);

    return () => {
      gsap.ticker.remove(onRaf);
      ro.disconnect();
      window.removeEventListener("load", recalc);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      lenis.destroy();
      lenisRef.current = null;
      setReady(false);
    };
  }, [reducedMotion]);

  const scrollTo = useMemo<ScrollTo>(() => {
    return (target, opts) => {
      const lenis = lenisRef.current;
      if (lenis && !reducedMotion) {
        lenis.scrollTo(target, {
          offset: opts?.offset ?? 0,
          immediate: opts?.immediate,
        });
        return;
      }
      // Reduced-motion / no-lenis fallback: native scroll.
      let el: HTMLElement | null = null;
      if (typeof target === "string") el = document.querySelector(target);
      else if (target instanceof HTMLElement) el = target;
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY + (opts?.offset ?? 0);
        window.scrollTo({ top, behavior: opts?.immediate ? "auto" : "auto" });
      } else if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
      }
    };
  }, [reducedMotion]);

  // `ready` is referenced so the provider re-renders when Lenis (re)initialises.
  void ready;

  return <LenisContext.Provider value={{ scrollTo }}>{children}</LenisContext.Provider>;
}

export function useLenis() {
  return useContext(LenisContext);
}
