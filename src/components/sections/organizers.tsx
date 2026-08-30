/* eslint-disable @next/next/no-img-element */
"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { useMotion } from "@/components/providers/reduced-motion";
import { COLLEGES, ORGANIZERS, PARTNERS, STAKEHOLDERS } from "@/lib/content";

const EASE = [0.16, 1, 0.3, 1] as const;

type Organizer = (typeof ORGANIZERS)[number];

function OrganizerCard({ person }: { person: Organizer }) {
  const { reducedMotion } = useMotion();
  const [open, setOpen] = useState(false);
  const regionId = useId();

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-xl border border-ink-line bg-ink-soft transition-colors duration-200 hover:border-brass/50">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-ink">
        <img
          src={person.image}
          alt={`Portrait of ${person.name}`}
          loading="lazy"
          className="h-full w-full object-cover object-top"
        />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h4 className="font-display text-xl text-bone">{person.name}</h4>
        <p className="mt-1 text-sm font-medium text-brass-light">{person.role}</p>
        <p className="mt-1 text-sm text-bone-muted">{person.college}</p>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls={regionId}
          data-cursor="expand"
          className="mt-4 inline-flex cursor-pointer items-center gap-1.5 self-start text-sm font-medium text-brass transition-colors hover:text-brass-light"
        >
          {open ? "Hide bio" : "Read full bio"}
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
            strokeWidth={1.5}
          />
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={regionId}
              key="bio"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                duration: reducedMotion ? 0.001 : 0.5,
                ease: EASE,
                opacity: { duration: reducedMotion ? 0.001 : 0.3 },
              }}
              className="overflow-hidden"
            >
              <p className="pt-4 text-sm leading-relaxed text-bone-text/85">{person.bio}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export function Organizers() {
  return (
    <Panel id="organizers" scheme="ink">
      <SectionHeading
        scheme="ink"
        eyebrow="Who convenes it"
        index="03"
        title="Organizers & Partners"
        intro="A deliberately interdisciplinary convening across four HBKU colleges, supported by partners contributing expertise, advisory time, and access to data and resources."
      />

      {/* Convening colleges — logo strip */}
      <div className="mt-14">
        <h3 className="font-label text-xs text-brass">Convening colleges</h3>
        <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
          {COLLEGES.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.04}>
              <div className="flex h-full flex-col items-center gap-4 rounded-xl border border-ink-line bg-ink-soft p-6 text-center">
                <div className="flex h-16 w-full items-center justify-center">
                  <img
                    src={c.logo}
                    alt={`${c.name} logo`}
                    loading="lazy"
                    className={
                      c.type === "image"
                        ? "max-h-16 w-auto rounded object-contain"
                        : "max-h-12 w-auto object-contain"
                    }
                  />
                </div>
                <span className="text-xs leading-snug text-bone-muted">{c.name}</span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Organizing team */}
      <div className="mt-16">
        <h3 className="font-label text-xs text-brass">Organizing Team</h3>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ORGANIZERS.map((person) => (
            <Reveal key={person.name}>
              <OrganizerCard person={person} />
            </Reveal>
          ))}
        </div>
      </div>

      {/* Supporting partners */}
      <div className="mt-16">
        <h3 className="font-label text-xs text-brass">Supporting Partners</h3>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {PARTNERS.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.04}>
              <article className="flex h-full items-start gap-5 rounded-xl border border-ink-line bg-ink-soft p-6">
                {/* Logo on a light chip so any-colored mark stays visible */}
                <div className="flex h-16 w-28 shrink-0 items-center justify-center rounded-lg bg-bone-soft p-3">
                  <img
                    src={p.logo}
                    alt={`${p.name} logo`}
                    loading="lazy"
                    className="max-h-10 w-auto object-contain"
                  />
                </div>
                <div>
                  <h4 className="text-base font-semibold text-bone">{p.name}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-bone-muted">{p.body}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Engaged national stakeholders */}
      <div className="mt-16">
        <Reveal>
          <div className="rounded-2xl border border-ink-line bg-ink-soft p-7 md:p-10">
            <h3 className="font-label text-xs text-brass">Engaged National Stakeholders</h3>
            <p className="mt-4 max-w-3xl text-lg leading-relaxed text-bone-text/85">
              {STAKEHOLDERS.body}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              {STAKEHOLDERS.named.map((n) => (
                <span
                  key={n}
                  className="rounded-full border border-ink-line px-3 py-1.5 text-xs text-bone-muted"
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </Panel>
  );
}
