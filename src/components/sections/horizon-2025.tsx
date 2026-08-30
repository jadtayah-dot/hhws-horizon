"use client";

import { useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Info } from "lucide-react";
import { Panel } from "@/components/ui/panel";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GalleryLightbox } from "@/components/sections/gallery-lightbox";
import { FeaturedVideo } from "@/components/ui/featured-video";
import { useMotion } from "@/components/providers/reduced-motion";
import { GALLERY, GALLERY_FILTERS, type GalleryFilterId } from "@/lib/gallery";
import { HORIZON_2025 } from "@/lib/content";
import { cn } from "@/lib/utils";

function ParallaxTile({
  index,
  onOpen,
  photo,
}: {
  index: number;
  onOpen: () => void;
  photo: (typeof GALLERY)[number];
}) {
  const { motionOk } = useMotion();
  const ref = useRef<HTMLButtonElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const range = motionOk ? (index % 2 === 0 ? 26 : -26) : 0;
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);

  // Bento rhythm: every 6th tile spans two columns/rows on large screens.
  const big = index % 6 === 0;

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onOpen}
      style={{ y }}
      data-cursor="view"
      data-cursor-label="View"
      className={cn(
        "group relative cursor-pointer overflow-hidden rounded-xl border border-ink-line bg-ink-soft",
        big ? "sm:col-span-2 sm:row-span-2 aspect-square" : "aspect-[4/3]",
      )}
      aria-label={`Open ${photo.alt}`}
    >
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        sizes={big ? "(max-width:768px) 92vw, 50vw" : "(max-width:768px) 46vw, 25vw"}
        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]"
        loading="lazy"
      />
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <span className="font-label absolute bottom-3 left-3 translate-y-1 text-[10px] text-bone opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
        {photo.dayLabel}
      </span>
    </motion.button>
  );
}

export function Horizon2025() {
  const [filter, setFilter] = useState<GalleryFilterId>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const photos = useMemo(
    () => (filter === "all" ? GALLERY : GALLERY.filter((p) => p.day === filter)),
    [filter],
  );

  return (
    <Panel id="horizon-2025" scheme="ink">
      <SectionHeading
        scheme="ink"
        eyebrow="Previous event · Proof of delivery"
        index="06"
        title="Horizon 2025"
        intro={
          <>
            <span className="font-medium text-bone">{HORIZON_2025.previousTitle}</span>
          </>
        }
      />

      {/* Positioning note */}
      <Reveal className="mt-8">
        <div className="flex items-start gap-3 rounded-xl border border-ink-line bg-ink-soft p-5 text-sm text-bone-muted">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-brass" strokeWidth={1.5} />
          <p>{HORIZON_2025.positioning}</p>
        </div>
      </Reveal>

      {/* Summary + at-a-glance facts for the previous edition */}
      <div className="mt-12 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          {HORIZON_2025.summary.map((p, i) => (
            <Reveal key={i} delay={i * 0.05} className="mb-5 last:mb-0">
              <p className="text-lg leading-relaxed text-bone-text/85">{p}</p>
            </Reveal>
          ))}
        </div>
        <div className="lg:col-span-4">
          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-ink-line bg-ink-soft p-6 lg:sticky lg:top-28">
              <span className="font-label text-[11px] text-brass">Previous edition · at a glance</span>
              <dl className="mt-5 space-y-4">
                {HORIZON_2025.previousFacts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-xs text-bone-muted">{f.label}</dt>
                    <dd className="mt-1 text-sm leading-snug text-bone">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Featured recap video */}
      <div className="mt-16">
        <div className="flex items-center gap-3">
          <span className="h-px w-8 bg-brass" aria-hidden />
          <span className="font-label text-xs text-brass">Watch · In motion</span>
        </div>
        <Reveal className="mt-6">
          <FeaturedVideo
            src={HORIZON_2025.video.src}
            poster={HORIZON_2025.video.poster || undefined}
            caption={HORIZON_2025.video.caption}
          />
        </Reveal>
      </div>

      {/* Photo gallery */}
      <div className="mt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h3 className="font-display text-2xl text-bone">Photo gallery</h3>

          {/* Day filter — reuses the animated-pill indicator pattern */}
          <div
            role="group"
            aria-label="Filter photos by day"
            className="flex items-center gap-1 rounded-full border border-ink-line bg-ink-soft p-1"
          >
            {GALLERY_FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFilter(f.id)}
                  aria-pressed={active}
                  data-cursor="link"
                  className={cn(
                    "relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-300",
                    active ? "bg-brass text-ink" : "text-bone-muted hover:text-bone",
                  )}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid auto-rows-auto grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {photos.map((photo, i) => (
            <ParallaxTile
              key={photo.src}
              index={i}
              photo={photo}
              onOpen={() => setLightboxIndex(i)}
            />
          ))}
        </div>

        {/* Ambient montage video slot — ffmpeg unavailable at build time; see report. */}
        <p className="font-label mt-6 text-[10px] text-bone-muted">
          Ambient montage video — optional, pending ffmpeg
        </p>
      </div>

      <GalleryLightbox
        photos={photos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onIndex={setLightboxIndex}
      />
    </Panel>
  );
}
