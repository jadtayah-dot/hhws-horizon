"use client";

import { ArrowUpRight, Users } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Magnetic } from "@/components/ui/magnetic";
import { SPEAKERS_PLACEHOLDER } from "@/lib/content";
import type { TabId } from "@/lib/tabs";

export function Speakers({ onNavigate }: { onNavigate: (id: TabId) => void }) {
  return (
    <Panel id="speakers" scheme="ink">
      <SectionHeading scheme="ink" eyebrow="The programme" index="05" title="Speakers" />

      <Reveal className="mt-12">
        <div className="relative overflow-hidden rounded-2xl border border-ink-line bg-ink-soft px-7 py-16 text-center md:px-14 md:py-24">
          <div aria-hidden className="data-grid absolute inset-0 text-bone opacity-[0.06]" />
          <div className="relative mx-auto max-w-2xl">
            <span className="mx-auto mb-7 grid h-14 w-14 place-items-center rounded-full border border-brass/40 text-brass">
              <Users className="h-6 w-6" strokeWidth={1.5} />
            </span>
            <p className="font-display text-2xl leading-snug text-bone md:text-3xl">
              {SPEAKERS_PLACEHOLDER.headline}
            </p>
            <p className="mt-6 text-base leading-relaxed text-bone-muted">
              {SPEAKERS_PLACEHOLDER.body}
            </p>
            <div className="mt-10 flex justify-center">
              <Magnetic>
                <button
                  type="button"
                  onClick={() => onNavigate("nominate")}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-brass px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-brass-light"
                >
                  Nominate a speaker
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </button>
              </Magnetic>
            </div>
          </div>
        </div>
      </Reveal>
    </Panel>
  );
}
