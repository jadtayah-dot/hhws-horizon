"use client";

import { useState } from "react";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { ExpandableCard } from "@/components/ui/expandable-card";
import { EvidenceToActionBeat } from "@/components/sections/evidence-beat";
import { CountUp } from "@/components/ui/count-up";
import { PhotoMontage } from "@/components/ui/photo-montage";
import { FLAGSHIP, OBJECTIVES, OUTCOMES, RATIONALE, THEMES } from "@/lib/content";
import { GALLERY } from "@/lib/gallery";

// Figures drawn straight from the brief (two days, four HBKU entities, six themes, five objectives).
const STATS = [
  { value: 2, suffix: "", label: "Days" },
  { value: 4, suffix: "", label: "HBKU colleges" },
  { value: 6, suffix: "", label: "Themes" },
  { value: 5, suffix: "", label: "Objectives" },
];

const ABOUT_MONTAGE = [
  ...GALLERY.filter((p) => p.day === "day-1").slice(3, 6),
  ...GALLERY.filter((p) => p.day === "day-2").slice(3, 6),
].map((p) => ({ src: p.src, alt: p.alt }));

export function About() {
  // One-open-at-a-time per group keeps the bento layout calm while expanding.
  const [openTheme, setOpenTheme] = useState<number | null>(0);
  const [openObjective, setOpenObjective] = useState<number | null>(0);

  return (
    <Panel id="about" scheme="bone">
      {/* Concept & Rationale */}
      <SectionHeading
        scheme="bone"
        eyebrow="About the Workshop"
        index="02"
        title={
          <>
            Evidence only changes outcomes when
            <span className="text-green"> people can act on it.</span>
          </>
        }
      />

      {/* Animated figures */}
      <Reveal className="mt-12">
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-bone-line bg-bone-line sm:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-bone-soft p-6 md:p-7">
              <div className="font-display text-4xl text-ink md:text-5xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </div>
              <div className="font-label mt-2 text-[11px] text-brass-deep">{s.label}</div>
            </div>
          ))}
        </div>
      </Reveal>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          {RATIONALE.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.05} className="mb-6 last:mb-0">
              <p className="text-lg leading-relaxed text-ink/85">{p}</p>
            </Reveal>
          ))}
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.1}>
            <figure className="rounded-2xl border border-bone-line bg-bone-soft p-8">
              <span className="font-label text-[11px] text-brass-deep">The premise</span>
              <blockquote className="font-display mt-4 text-2xl leading-snug text-ink md:text-3xl">
                “{RATIONALE.premise}”
              </blockquote>
            </figure>
          </Reveal>
        </div>
      </div>

      {/* Pinned cinematic beat: from evidence to action */}
      <EvidenceToActionBeat />

      {/* Editorial image band — ambient montage of real workshop photography */}
      <Reveal className="mt-12">
        <figure className="relative overflow-hidden rounded-2xl border border-bone-line">
          <PhotoMontage
            photos={ABOUT_MONTAGE}
            decorative
            interval={5000}
            className="aspect-[16/9] w-full md:aspect-[16/6]"
            sizes="100vw"
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-t from-ink/65 via-transparent to-transparent"
          />
          <figcaption className="absolute bottom-4 left-5 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-brass" />
            <span className="font-label text-[10px] text-bone">
              An interdisciplinary convening · Horizon Hub Workshop Series, HBKU
            </span>
          </figcaption>
        </figure>
      </Reveal>

      {/* Themes */}
      <div className="mt-24">
        <SectionHeading scheme="bone" eyebrow="Six themes" index="3.2" title="Themes" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {THEMES.map((theme, i) => (
            <ExpandableCard
              key={i}
              scheme="bone"
              index={`Theme ${String(i + 1).padStart(2, "0")}`}
              title={theme.title}
              teaser={theme.body}
              body={theme.body}
              open={openTheme === i}
              onToggle={() => setOpenTheme(openTheme === i ? null : i)}
            />
          ))}
        </div>
      </div>

      {/* Objectives */}
      <div className="mt-24">
        <SectionHeading scheme="bone" eyebrow="Five objectives" index="3.3" title="Objectives" />
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {OBJECTIVES.map((obj, i) => (
            <ExpandableCard
              key={i}
              scheme="bone"
              index={`Objective ${String(i + 1).padStart(2, "0")}`}
              title={obj.title}
              body={obj.body}
              open={openObjective === i}
              onToggle={() => setOpenObjective(openObjective === i ? null : i)}
            />
          ))}
        </div>
      </div>

      {/* Expected Outcomes */}
      <div className="mt-24">
        <SectionHeading
          scheme="bone"
          eyebrow="What this produces"
          index="3.4"
          title="Expected Outcomes"
        />
        <ol className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-bone-line bg-bone-line md:grid-cols-2">
          {OUTCOMES.map((o, i) => (
            <Reveal as="li" key={i} delay={i * 0.04} className="bg-bone-soft">
              <div className="flex gap-5 p-7">
                <span className="font-label shrink-0 text-sm text-brass-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="text-base leading-relaxed text-ink/85">{o}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>

      {/* Flagship Alignment */}
      <div className="mt-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-2xl bg-green px-7 py-12 text-bone-text md:px-14 md:py-16">
            <div aria-hidden className="data-grid absolute inset-0 text-bone opacity-[0.12]" />
            <div className="relative">
              <span className="font-label text-[11px] text-brass-light">Flagship Alignment</span>
              <p className="font-display mt-5 max-w-4xl text-2xl leading-snug text-bone md:text-[2rem]">
                {FLAGSHIP.body}
              </p>
              <p className="mt-7 inline-flex items-center gap-2 rounded-full border border-bone/25 px-4 py-2 text-sm text-bone">
                <span className="h-1.5 w-1.5 rounded-full bg-brass" />
                {FLAGSHIP.area}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </Panel>
  );
}
