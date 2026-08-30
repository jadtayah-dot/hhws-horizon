"use client";

import { useEffect, useRef } from "react";
import { useMotion } from "@/components/providers/reduced-motion";
import { gsap, registerGsap, ScrollTrigger } from "@/lib/gsap";
import { cn } from "@/lib/utils";

// Phrasing drawn from the brief's Overview / Rationale — not invented copy.
const STAGES = [
  { key: "Evidence", body: "The data exists." },
  {
    key: "Data storytelling",
    body: "Translating complex indicators into clear, credible, human-centred narratives.",
  },
  {
    key: "Action",
    body: "Evidence decision-makers can interpret, communicate, and act on.",
  },
] as const;

/**
 * The pinned "from evidence to action" storytelling beat.
 * Desktop: the section pins and a progress line draws across three stages as you scroll.
 * Reduced motion / touch: a static three-step row (no pin, no scrub).
 */
export function EvidenceToActionBeat() {
  const { motionOk } = useMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const stageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (!motionOk) return;
    const root = rootRef.current;
    if (!root) return;
    registerGsap();

    const ctx = gsap.context(() => {
      // Dim all stages initially; the line starts collapsed.
      gsap.set(stageRefs.current, { opacity: 0.25 });
      gsap.set(lineRef.current, { scaleX: 0, transformOrigin: "left center" });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "+=180%",
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });

      tl.to(lineRef.current, { scaleX: 1, ease: "none" }, 0);
      STAGES.forEach((_, i) => {
        tl.to(
          stageRefs.current[i],
          { opacity: 1, ease: "none", duration: 0.2 },
          i * 0.4,
        );
      });

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, [motionOk]);

  return (
    <div ref={rootRef} className="relative mt-24 flex min-h-[60vh] items-center py-16">
      <div className="w-full">
        <span className="font-label text-[11px] text-brass-deep">From evidence to action</span>

        <div className="relative mt-12">
          {/* Track */}
          <div className="absolute left-0 right-0 top-6 h-px bg-bone-line" aria-hidden />
          <div
            ref={lineRef}
            className="absolute left-0 right-0 top-6 h-px bg-brass"
            aria-hidden
          />

          <ol className="relative grid gap-12 md:grid-cols-3">
            {STAGES.map((s, i) => (
              <li key={s.key}>
                <div
                  ref={(el) => {
                    stageRefs.current[i] = el;
                  }}
                  className={cn("transition-opacity", !motionOk && "opacity-100")}
                >
                  <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-brass bg-bone font-label text-sm text-ink">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h4 className="font-display mt-6 text-2xl text-ink">{s.key}</h4>
                  <p className="mt-3 max-w-xs text-base leading-relaxed text-ink-muted">
                    {s.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
