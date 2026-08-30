"use client";

import { ReducedMotionProvider } from "./reduced-motion";
import { LenisProvider } from "./lenis-provider";
import { CustomCursor } from "@/components/cursor/custom-cursor";
import { ScrollProgress } from "@/components/nav/scroll-progress";

/** Client boundary: motion context + smooth scroll + global chrome (cursor, progress). */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ReducedMotionProvider>
      <LenisProvider>
        <ScrollProgress />
        <CustomCursor />
        {children}
      </LenisProvider>
    </ReducedMotionProvider>
  );
}
