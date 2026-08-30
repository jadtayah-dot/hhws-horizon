"use client";

import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { PRACTICAL } from "@/lib/content";

export function Practical() {
  return (
    <Panel id="practical" scheme="ink">
      <SectionHeading
        scheme="ink"
        eyebrow="Plan your participation"
        index="08"
        title="Practical Information"
      />

      <dl className="mt-12 divide-y divide-ink-line border-y border-ink-line">
        {PRACTICAL.map((item, i) => (
          <Reveal
            key={item.label}
            as="div"
            delay={i * 0.04}
            className="grid gap-2 py-7 md:grid-cols-12 md:gap-8"
          >
            <dt className="font-label text-xs text-brass md:col-span-3 md:pt-1">{item.label}</dt>
            <dd className="text-base leading-relaxed text-bone-text/90 md:col-span-9">
              {"email" in item && item.email ? (
                <a
                  href={`mailto:${item.value}`}
                  data-cursor="link"
                  className="text-brass-light underline decoration-brass/40 underline-offset-4 transition-colors hover:text-brass"
                >
                  {item.value}
                </a>
              ) : (
                item.value
              )}
            </dd>
          </Reveal>
        ))}
      </dl>
    </Panel>
  );
}
