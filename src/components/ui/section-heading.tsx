"use client";

import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  index?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  scheme?: "ink" | "bone";
  className?: string;
  align?: "left" | "center";
};

/** Editorial section header: eyebrow label, oversized tracked index number, display title. */
export function SectionHeading({
  eyebrow,
  index,
  title,
  intro,
  scheme = "ink",
  className,
  align = "left",
}: SectionHeadingProps) {
  const muted = scheme === "ink" ? "text-bone-muted" : "text-ink-muted";
  const strong = scheme === "ink" ? "text-bone" : "text-ink";
  const accent = scheme === "ink" ? "text-brass" : "text-brass-deep";

  return (
    <div
      className={cn(
        "relative",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {index && (
        // Decorative oversized numeral via ::before so it never affects the
        // accessibility tree or contrast checks (it carries no real text node).
        <span
          aria-hidden="true"
          data-index={index}
          className={cn(
            "font-label pointer-events-none absolute -top-10 right-0 select-none text-7xl font-medium opacity-[0.13] before:content-[attr(data-index)] md:-top-16 md:text-8xl",
            scheme === "ink" ? "text-bone" : "text-ink",
          )}
        />
      )}
      <Reveal>
        <div className={cn("flex items-center gap-3", align === "center" && "justify-center")}>
          <span className="h-px w-8 bg-brass" aria-hidden="true" />
          {eyebrow && <span className={cn("font-label text-xs", accent)}>{eyebrow}</span>}
        </div>
      </Reveal>
      <Reveal delay={0.05}>
        <h2
          className={cn(
            "font-display mt-5 text-[length:var(--text-display)] leading-[1.02]",
            strong,
          )}
        >
          {title}
        </h2>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <div
            className={cn(
              "mt-6 max-w-2xl text-base leading-relaxed md:text-lg",
              muted,
              align === "center" && "mx-auto",
            )}
          >
            {intro}
          </div>
        </Reveal>
      )}
    </div>
  );
}
