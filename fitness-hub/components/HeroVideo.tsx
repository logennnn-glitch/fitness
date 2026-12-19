"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { SITE } from "@/lib/site";

/** Phone-style frame for the vertical studio walkthrough clip (/public/videos/promo.mp4). */
export function HeroVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  function toggle() {
    const v = ref.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  return (
    <div className="relative animate-floaty">
      <div aria-hidden className="absolute -inset-6 -z-10 bg-white/[0.06] blur-3xl" />
      <div className="metal-frame metal-frame-hot rounded-[2.4rem] p-[3px]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-[2.3rem] bg-carbon">
          <video
            ref={ref}
            className="h-full w-full object-cover grayscale-[0.55] contrast-110"
            src="/videos/promo.mp4"
            poster="/videos/promo-poster.jpg"
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Walkthrough of the Fitness Hub studio floor"
          />
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian/80 via-transparent to-obsidian/30" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-4">
            <div>
              <p className="eyebrow text-[0.55rem] text-steel-300">Studio preview</p>
              <p className="font-display text-xl font-bold uppercase leading-tight">{SITE.name}</p>
            </div>
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? "Pause video" : "Play video"}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-obsidian transition hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-px" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
