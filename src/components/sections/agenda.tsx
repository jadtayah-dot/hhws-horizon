"use client";

import { CalendarClock } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { AGENDA_PLACEHOLDER } from "@/lib/content";

export function Agenda() {
  return (
    <Panel id="agenda" scheme="bone">
      <SectionHeading scheme="bone" eyebrow="Two days" index="04" title="Agenda" />

      <Reveal className="mt-12">
        <div className="relative overflow-hidden rounded-2xl border border-bone-line bg-bone-soft px-7 py-16 text-center md:px-14 md:py-24">
          <div aria-hidden className="data-grid absolute inset-0 text-ink opacity-[0.05]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto mb-7 grid h-14 w-14 place-items-center rounded-full border border-brass/40 text-brass">
              <CalendarClock className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <p className="font-display text-2xl leading-snug text-ink md:text-3xl">
              {AGENDA_PLACEHOLDER.headline}
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink-muted">
              {AGENDA_PLACEHOLDER.body}
            </p>
            <p className="font-label mt-10 inline-flex items-center gap-2 text-[11px] text-brass-deep">
              <span className="h-1.5 w-1.5 rounded-full bg-brass" />
              To be announced
            </p>
          </div>
        </div>
      </Reveal>
    </Panel>
  );
}
