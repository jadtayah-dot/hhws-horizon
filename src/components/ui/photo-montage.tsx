"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useMotion } from "@/components/providers/reduced-motion";
import { cn } from "@/lib/utils";

type MontagePhoto = { src: string; alt: string };

type PhotoMontageProps = {
  photos: MontagePhoto[];
  interval?: number;
  className?: string;
  sizes?: string;
  /** Decorative background use — hide from assistive tech. */
  decorative?: boolean;
  priority?: boolean;
};

/**
 * Ambient Ken-Burns photo montage: slow crossfade + zoom through a set of images,
 * reading like a muted looping video without any video asset. Pauses when offscreen
 * or when the tab is hidden. Under reduced motion it shows a single static image.
 */
export function PhotoMontage({
  photos,
  interval = 4200,
  className,
  sizes = "100vw",
  decorative = false,
  priority = false,
}: PhotoMontageProps) {
  const { reducedMotion } = useMotion();
  const [idx, setIdx] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const onScreen = useRef(true);

  useEffect(() => {
    if (reducedMotion || photos.length <= 1) return;
    const el = ref.current;
    const io = new IntersectionObserver((e) => (onScreen.current = e[0].isIntersecting), {
      threshold: 0.1,
    });
    if (el) io.observe(el);
    const t = setInterval(() => {
      if (onScreen.current && !document.hidden) {
        setIdx((i) => (i + 1) % photos.length);
      }
    }, interval);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, [photos.length, interval, reducedMotion]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)} aria-hidden={decorative}>
      {photos.map((p, i) => (
        <Image
          key={p.src}
          src={p.src}
          alt={decorative ? "" : p.alt}
          fill
          sizes={sizes}
          priority={priority && i === 0}
          className={cn(
            "object-cover transition-opacity duration-[1500ms] ease-[cubic-bezier(0.16,1,0.3,1)]",
            i === idx ? "opacity-100" : "opacity-0",
            !reducedMotion && i === idx && "animate-kenburns",
          )}
        />
      ))}
    </div>
  );
}
