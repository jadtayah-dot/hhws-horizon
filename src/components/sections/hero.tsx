"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HeroBackground } from "@/components/hero/hero-background";
import { KineticText } from "@/components/ui/kinetic-text";
import { Magnetic } from "@/components/ui/magnetic";
import { PhotoMontage } from "@/components/ui/photo-montage";
import { useMotion } from "@/components/providers/reduced-motion";
import { KEY_FACTS, SITE } from "@/lib/content";
import { GALLERY } from "@/lib/gallery";
import type { TabId } from "@/lib/tabs";

const EASE = [0.16, 1, 0.3, 1] as const;

// A spread of real Horizon photos for the ambient hero montage.
const HERO_MONTAGE = [
  ...GALLERY.filter((p) => p.day === "day-1").slice(0, 3),
  ...GALLERY.filter((p) => p.day === "day-2").slice(0, 3),
].map((p) => ({ src: p.src, alt: p.alt }));

export function Hero({ onNavigate }: { onNavigate: (id: TabId) => void }) {
  const { reducedMotion } = useMotion();

  const fade = (delay: number) =>
    reducedMotion
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.001 } }
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, ease: EASE, delay },
        };

  return (
    <section className="relative flex min-h-[100svh] flex-col justify-center overflow-hidden bg-ink">
      {/* Aurora — drifting blue gradient blobs (frozen under reduced motion) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="animate-aurora absolute -left-1/4 -top-[10%] h-[70vh] w-[70vh] rounded-full opacity-40 blur-3xl"
          style={{ background: "radial-gradient(circle, var(--color-blue) 0%, transparent 70%)" }}
        />
        <div
          className="animate-aurora absolute -bottom-[20%] right-[-15%] h-[80vh] w-[80vh] rounded-full opacity-30 blur-3xl"
          style={{
            animationDelay: "-12s",
            background: "radial-gradient(circle, var(--color-steel) 0%, transparent 70%)",
          }}
        />
        <div
          className="animate-aurora absolute left-[28%] top-[18%] h-[50vh] w-[50vh] rounded-full opacity-25 blur-3xl"
          style={{
            animationDelay: "-6s",
            background: "radial-gradient(circle, var(--color-blue-bright) 0%, transparent 70%)",
          }}
        />
      </div>

      <HeroBackground />

      {/* Legibility vignettes (navy) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,transparent_28%,rgba(10,27,48,0.5)_72%,rgba(10,27,48,0.92)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent"
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-28 pb-16 md:px-8 md:pt-32">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text column */}
          <div className="lg:col-span-7">
            <motion.p {...fade(0.05)} className="font-label text-xs text-brass">
              {SITE.series} · {SITE.university}
            </motion.p>

            <h1 className="font-display mt-6 max-w-3xl text-[length:var(--text-mega)] leading-[0.92] text-bone">
              <KineticText text="From Evidence to Action" emphasize={["to"]} delay={0.15} />
              <motion.span
                {...fade(0.7)}
                className="mt-4 block max-w-2xl text-[length:var(--text-display)] font-normal leading-[1.05] text-bone-text/90"
              >
                Data Storytelling for Inclusive and Sustainable Education Policy in Qatar
              </motion.span>
            </h1>

            <motion.p
              {...fade(0.85)}
              className="mt-8 max-w-xl text-base leading-relaxed text-bone-muted md:text-lg"
            >
              {SITE.tagline}
            </motion.p>

            <motion.div {...fade(1)} className="mt-10 flex flex-wrap items-center gap-4">
              <Magnetic cursor="link">
                <button
                  type="button"
                  onClick={() => onNavigate("nominate")}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-brass px-7 py-3.5 text-sm font-semibold text-ink transition-colors duration-200 hover:bg-brass-light"
                >
                  {SITE.primaryCta.label}
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={2}
                  />
                </button>
              </Magnetic>
              <button
                type="button"
                onClick={() => onNavigate("about")}
                data-cursor="link"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-bone/25 px-7 py-3.5 text-sm font-medium text-bone transition-colors duration-200 hover:border-brass hover:text-brass-light"
              >
                About the workshop
              </button>
            </motion.div>
          </div>

          {/* Image column — ambient Ken-Burns montage of real Horizon photos */}
          <motion.div
            {...fade(0.5)}
            className="lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-brass/25 shadow-2xl shadow-black/40">
              <PhotoMontage
                photos={HERO_MONTAGE}
                decorative
                priority
                className="aspect-[16/10] w-full lg:aspect-[4/5]"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-brass" />
                <span className="font-label text-[10px] text-bone">
                  Horizon Hub Workshop Series · HBKU
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Key-facts strip */}
        <motion.dl
          {...fade(1.15)}
          className="mt-14 grid grid-cols-2 gap-x-6 gap-y-6 border-t border-ink-line pt-8 sm:grid-cols-3 lg:grid-cols-6"
        >
          {KEY_FACTS.map((f) => (
            <div key={f.label}>
              <dt className="font-label text-[10px] text-brass">{f.label}</dt>
              <dd className="mt-1.5 text-sm font-medium leading-snug text-bone">{f.value}</dd>
              {"note" in f && f.note && (
                <dd className="mt-0.5 text-xs leading-snug text-bone-muted">{f.note}</dd>
              )}
            </div>
          ))}
        </motion.dl>
      </div>

      {/* Scroll cue */}
      <motion.div
        {...fade(1.3)}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-6 z-10 flex justify-center"
      >
        <span className="flex items-center gap-2 text-bone-muted">
          <span className="font-label text-[10px]">Scroll</span>
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-brass" strokeWidth={1.5} />
        </span>
      </motion.div>
    </section>
  );
}
