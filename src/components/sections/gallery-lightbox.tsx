"use client";

import { useCallback, useEffect } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useMotion } from "@/components/providers/reduced-motion";
import type { GalleryPhoto } from "@/lib/gallery";

type LightboxProps = {
  photos: GalleryPhoto[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
};

/**
 * Accessible image lightbox built on Radix Dialog — provides focus trap, Esc-to-close,
 * and aria-modal semantics for free. Left/Right arrows move between photos.
 */
export function GalleryLightbox({ photos, index, onClose, onIndex }: LightboxProps) {
  const { reducedMotion } = useMotion();
  const open = index !== null;
  const photo = index !== null ? photos[index] : null;

  const go = useCallback(
    (dir: number) => {
      if (index === null) return;
      const next = (index + dir + photos.length) % photos.length;
      onIndex(next);
    },
    [index, photos.length, onIndex],
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go]);

  return (
    <Dialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <AnimatePresence>
        {open && photo && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[var(--z-overlay)] bg-ink/92 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0.001 : 0.25 }}
              />
            </Dialog.Overlay>

            <Dialog.Content
              asChild
              forceMount
              aria-label={`Horizon 2025 photo ${index! + 1} of ${photos.length}`}
              onOpenAutoFocus={(e) => e.preventDefault()}
            >
              <motion.div
                className="fixed inset-0 z-[var(--z-overlay)] flex flex-col items-center justify-center p-4 md:p-10"
                initial={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: reducedMotion ? 1 : 0.98 }}
                transition={{ duration: reducedMotion ? 0.001 : 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <Dialog.Title className="sr-only">{photo.alt}</Dialog.Title>

                {/* Close */}
                <Dialog.Close
                  className="absolute right-4 top-4 grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-bone/20 text-bone transition-colors hover:border-brass hover:text-brass md:right-8 md:top-8"
                  aria-label="Close"
                  data-cursor="link"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} />
                </Dialog.Close>

                {/* Prev / Next */}
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous photo"
                  data-cursor="link"
                  className="absolute left-2 top-1/2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-bone/20 text-bone transition-colors hover:border-brass hover:text-brass md:left-6"
                >
                  <ChevronLeft className="h-6 w-6" strokeWidth={1.5} />
                </button>
                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next photo"
                  data-cursor="link"
                  className="absolute right-2 top-1/2 grid h-12 w-12 -translate-y-1/2 cursor-pointer place-items-center rounded-full border border-bone/20 text-bone transition-colors hover:border-brass hover:text-brass md:right-6"
                >
                  <ChevronRight className="h-6 w-6" strokeWidth={1.5} />
                </button>

                <div className="relative max-h-[78vh] w-auto max-w-5xl overflow-hidden rounded-lg">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    width={photo.width}
                    height={photo.height}
                    sizes="(max-width: 768px) 92vw, 80vw"
                    className="h-auto max-h-[78vh] w-auto object-contain"
                    priority
                  />
                </div>

                <div className="mt-4 flex items-center gap-3 text-center">
                  <span className="font-label text-[11px] text-brass">{photo.dayLabel}</span>
                  <span className="text-sm text-bone-muted">
                    {photo.caption || photo.alt} · {index! + 1} / {photos.length}
                  </span>
                </div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
