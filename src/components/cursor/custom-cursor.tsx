"use client";

import { useEffect, useRef, useState } from "react";
import { useMotion } from "@/components/providers/reduced-motion";
import { lerp } from "@/lib/utils";

type CursorKind = "default" | "view" | "expand" | "link";

/**
 * Custom dynamic cursor: a near-instant dot + a trailing ring that lags via lerp.
 * - Magnetic hover: over `[data-cursor-snap]` targets the ring eases to the element centre.
 * - Context states via `data-cursor="view|expand|link"` (+ optional `data-cursor-label`).
 * - Hidden on touch / reduced-motion (native cursor restored). Real pointer semantics remain.
 */
export function CustomCursor() {
  const { motionOk } = useMotion();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [kind, setKind] = useState<CursorKind>("default");
  const [label, setLabel] = useState("");
  const [visible, setVisible] = useState(false);

  // Mirror `visible` into a ref so the rAF closure reads the latest value cheaply.
  const visibleRef = useRef(false);
  visibleRef.current = visible;

  useEffect(() => {
    if (!motionOk) return;

    const root = document.documentElement;
    root.classList.add("cursor-none");

    const pointer = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const dot = { x: pointer.x, y: pointer.y };
    const ring = { x: pointer.x, y: pointer.y };
    let snapRect: DOMRect | null = null;
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      if (!visibleRef.current) setVisible(true);
    };

    const onOver = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(
        "[data-cursor],a,button,[role='button'],input,textarea,select,label",
      ) as HTMLElement | null;
      if (!el) {
        reset();
        return;
      }
      const ck = (el.getAttribute("data-cursor") as CursorKind) || "link";
      setKind(ck);
      setLabel(el.getAttribute("data-cursor-label") || "");
      snapRect = el.hasAttribute("data-cursor-snap")
        ? el.getBoundingClientRect()
        : null;
    };

    const reset = () => {
      setKind("default");
      setLabel("");
      snapRect = null;
    };

    const onLeaveWindow = () => setVisible(false);

    const tick = () => {
      // Dot tracks the pointer closely; ring lags for the signature trail.
      dot.x = lerp(dot.x, pointer.x, 0.35);
      dot.y = lerp(dot.y, pointer.y, 0.35);

      const tx = snapRect ? snapRect.left + snapRect.width / 2 : pointer.x;
      const ty = snapRect ? snapRect.top + snapRect.height / 2 : pointer.y;
      ring.x = lerp(ring.x, tx, snapRect ? 0.22 : 0.16);
      ring.y = lerp(ring.y, ty, snapRect ? 0.22 : 0.16);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${dot.x}px, ${dot.y}px, 0) translate(-50%, -50%)`;
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeaveWindow);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeaveWindow);
      root.classList.remove("cursor-none");
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [motionOk]);

  if (!motionOk) return null;

  const ringSize =
    kind === "view" ? 76 : kind === "expand" ? 56 : kind === "link" ? 48 : 30;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[var(--z-cursor)] hidden md:block print:!hidden"
      style={{ opacity: visible ? 1 : 0, transition: "opacity 300ms var(--ease-soft)" }}
    >
      {/* Ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 grid place-items-center rounded-full border will-change-transform"
        style={{
          width: ringSize,
          height: ringSize,
          borderColor:
            kind === "default"
              ? "color-mix(in srgb, var(--color-brass) 80%, transparent)"
              : "var(--color-bone)",
          mixBlendMode: "difference",
          transition:
            "width 300ms var(--ease-expo), height 300ms var(--ease-expo), border-color 200ms linear",
        }}
      >
        {kind === "view" && (
          <span className="font-label text-[10px] tracking-[0.2em] text-bone">
            {label || "View"}
          </span>
        )}
        {kind === "expand" && (
          <span className="text-bone text-lg leading-none">+</span>
        )}
      </div>

      {/* Dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 rounded-full bg-brass will-change-transform"
        style={{
          width: kind === "default" ? 6 : 4,
          height: kind === "default" ? 6 : 4,
          transition: "width 200ms var(--ease-expo), height 200ms var(--ease-expo)",
        }}
      />
    </div>
  );
}
