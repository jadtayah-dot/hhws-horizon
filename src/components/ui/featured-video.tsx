"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useMotion } from "@/components/providers/reduced-motion";
import { cn } from "@/lib/utils";

type FeaturedVideoProps = {
  src: string;
  poster?: string;
  caption?: string;
  className?: string;
};

/**
 * Cinematic featured video. Orientation-agnostic: the clip is centered with
 * object-contain inside a navy ambient band (data-grid + blue glow + brass
 * frame), so a vertical Reel or a landscape edit both read intentionally.
 * Muted autoplay + loop + playsInline; pauses when offscreen; mute/play controls.
 * Under reduced motion it does not autoplay (poster + play button). If the file
 * is missing, the whole block removes itself rather than showing a broken player.
 */
export function FeaturedVideo({ src, poster, caption, className }: FeaturedVideoProps) {
  const { reducedMotion } = useMotion();
  const ref = useRef<HTMLVideoElement>(null);
  const [hidden, setHidden] = useState(false);
  const [muted, setMuted] = useState(true);
  const [playing, setPlaying] = useState(!reducedMotion);

  useEffect(() => {
    const v = ref.current;
    if (!v || reducedMotion) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          v.play().then(() => setPlaying(true)).catch(() => {});
        } else {
          v.pause();
          setPlaying(false);
        }
      },
      { threshold: 0.25 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reducedMotion]);

  if (hidden) return null;

  const togglePlay = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  };
  const toggleMute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const ctrlClass =
    "grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-bone/25 bg-ink/50 text-bone backdrop-blur transition-colors hover:border-brass hover:text-brass";

  return (
    <figure
      className={cn(
        "relative overflow-hidden rounded-2xl border border-ink-line bg-ink",
        className,
      )}
    >
      <div aria-hidden className="data-grid absolute inset-0 text-bone opacity-[0.05]" />
      <div
        aria-hidden
        className="absolute inset-0 bg-[radial-gradient(120%_80%_at_50%_25%,color-mix(in_srgb,var(--color-blue)_22%,transparent),transparent_70%)]"
      />

      <div className="relative flex max-h-[78vh] items-center justify-center p-4 md:p-8">
        <video
          ref={ref}
          src={src}
          poster={poster || undefined}
          muted
          loop
          playsInline
          autoPlay={!reducedMotion}
          preload="metadata"
          onError={() => setHidden(true)}
          className="max-h-[70vh] w-auto max-w-full rounded-xl border border-brass/25 shadow-2xl shadow-black/50"
        />
      </div>

      {/* Controls */}
      <div className="absolute bottom-4 right-4 flex gap-2">
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          data-cursor="link"
          className={ctrlClass}
        >
          {muted ? (
            <VolumeX className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Volume2 className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
        <button
          type="button"
          onClick={togglePlay}
          aria-label={playing ? "Pause video" : "Play video"}
          data-cursor="link"
          className={ctrlClass}
        >
          {playing ? (
            <Pause className="h-4 w-4" strokeWidth={1.5} />
          ) : (
            <Play className="h-4 w-4" strokeWidth={1.5} />
          )}
        </button>
      </div>

      {caption && (
        <figcaption className="absolute bottom-5 left-5 flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-brass" />
          <span className="font-label text-[10px] text-bone">{caption}</span>
        </figcaption>
      )}
    </figure>
  );
}
