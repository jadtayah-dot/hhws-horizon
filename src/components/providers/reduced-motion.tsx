"use client";

import { createContext, useContext, useEffect, useState } from "react";

/**
 * Tracks the user's `prefers-reduced-motion` setting and whether the device is
 * touch / coarse-pointer. Both gate the heavy motion + custom cursor across the app.
 */
type MotionState = {
  /** true when the user asked for reduced motion. */
  reducedMotion: boolean;
  /** true on coarse-pointer (touch) devices — custom cursor + magnetic hover disabled. */
  isTouch: boolean;
  /** convenience: rich desktop motion is allowed. */
  motionOk: boolean;
};

const MotionContext = createContext<MotionState>({
  reducedMotion: false,
  isTouch: false,
  motionOk: true,
});

export function ReducedMotionProvider({ children }: { children: React.ReactNode }) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isTouch, setIsTouch] = useState(false);

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const touch = window.matchMedia("(pointer: coarse)");

    const sync = () => {
      setReducedMotion(rm.matches);
      setIsTouch(touch.matches);
    };
    sync();

    rm.addEventListener("change", sync);
    touch.addEventListener("change", sync);
    return () => {
      rm.removeEventListener("change", sync);
      touch.removeEventListener("change", sync);
    };
  }, []);

  const motionOk = !reducedMotion && !isTouch;

  return (
    <MotionContext.Provider value={{ reducedMotion, isTouch, motionOk }}>
      {children}
    </MotionContext.Provider>
  );
}

export function useMotion() {
  return useContext(MotionContext);
}
