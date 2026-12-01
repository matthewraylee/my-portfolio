"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Maximize2, Play, X } from "lucide-react";
import { Placeholder } from "@/components/ui/Placeholder";
import type { MediaItem } from "@/content/projects/types";
import { cn } from "@/lib/utils";

const PLAY_EVENT = "jewel:play";

type JewelCaseProps = {
  media: MediaItem[];
  spineLabel: string;
  /** Accessible name for the carousel, e.g. "GarbEdge media". */
  label: string;
};

const iconProps = { size: 20, strokeWidth: 1.75, "aria-hidden": true } as const;

function youtubeSrc(id: string) {
  // Privacy-enhanced domain; loaded only after someone presses play.
  return `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`;
}

/**
 * The jewel case slideshow (work section handoff, section 4): a CD-case frame
 * with a spine (desktop), a 4:3 scroll-snap track, a control strip under the
 * picture, a thumbnail tray (desktop) or dots (phones), and a lightbox.
 * Nothing loads from YouTube until someone presses play.
 */
export function JewelCase({ media, spineLabel, label }: JewelCaseProps) {
  const count = media.length;
  const many = count > 1;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState<Set<number>>(() => new Set());
  const [lightbox, setLightbox] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const current = media[index];

  const goTo = useCallback(
    (i: number) => {
      const track = trackRef.current;
      if (!track) return;
      const next = (i + count) % count;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      track.scrollTo({ left: next * track.clientWidth, behavior: reduce ? "auto" : "smooth" });
      setIndex(next);
    },
    [count]
  );

  const play = useCallback(
    (i: number) => {
      goTo(i);
      setPlaying((prev) => new Set(prev).add(i));
    },
    [goTo]
  );

  // Follow swipes: the slide closest to the track's scroll position.
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setIndex(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
      });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      track.removeEventListener("scroll", onScroll);
    };
  }, []);

  // "watch the demo" and similar actions elsewhere on the page.
  useEffect(() => {
    const onPlay = (e: Event) => {
      const slide = (e as CustomEvent<number>).detail;
      if (slide >= 0 && slide < count) play(slide);
    };
    window.addEventListener(PLAY_EVENT, onPlay);
    return () => window.removeEventListener(PLAY_EVENT, onPlay);
  }, [count, play]);

  const openLightbox = () => {
    setLightbox(true);
    dialogRef.current?.showModal();
  };
  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  // Arrow keys only while the slideshow has focus.
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (!many) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    }
  };

  const counter = (
    <span className="numerals text-[14px] text-fg lg:text-[15px]">
      {String(index + 1).padStart(2, "0")}{" "}
      <span className="text-muted">/ {String(count).padStart(2, "0")}</span>
    </span>
  );

  const fullSize = (
    <button type="button" onClick={openLightbox} aria-label="View full size" className="strip-button">
      <Maximize2 {...iconProps} size={18} />
    </button>
  );

  const prevNext = many && (
    <>
      <button type="button" onClick={() => goTo(index - 1)} aria-label="Previous slide" className="key">
        <ChevronLeft {...iconProps} />
      </button>
      <button type="button" onClick={() => goTo(index + 1)} aria-label="Next slide" className="key">
        <ChevronRight {...iconProps} />
      </button>
    </>
  );

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      className="rounded-md outline-offset-4 focus-visible:outline-2 focus-visible:outline-accent"
    >
      {/* The case */}
      <div
        className="relative flex overflow-hidden rounded-md border bg-surface"
        style={{ borderColor: "var(--key-border)", boxShadow: "var(--case-shadow)" }}
      >
        {/* Spine (desktop only) */}
        <div
          aria-hidden="true"
          className="hidden w-[46px] flex-none flex-col items-center justify-between border-r border-line py-3.5 lg:flex"
          style={{ background: "var(--spine-bg)" }}
        >
          <span className="block h-[3px] w-3.5 rounded-sm" style={{ background: "var(--key-border)" }} />
          <span
            className="text-[11px] tracking-[0.3em] text-muted [font-stretch:125%] [writing-mode:vertical-rl]"
            style={{ transform: "rotate(180deg)" }}
          >
            {spineLabel}
          </span>
          <span className="block h-[3px] w-3.5 rounded-sm" style={{ background: "var(--key-border)" }} />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          {/* Stage: 4:3 scroll-snap track */}
          <div className="relative">
            <div ref={trackRef} className="slide-track aspect-[4/3]">
              {media.map((item, i) => (
                <div
                  key={i}
                  id={`slide-${i + 1}`}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${count}`}
                  aria-hidden={i !== index ? true : undefined}
                  className="relative h-full"
                  style={{ background: "var(--ph-tile)" }}
                >
                  <Slide
                    item={item}
                    first={i === 0}
                    playing={playing.has(i)}
                    onPlay={() => play(i)}
                    tabbable={i === index}
                  />
                </div>
              ))}
            </div>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{ background: "var(--sheen)" }}
            />
          </div>

          {/* Control strip: under the stage, never on top of it */}
          <div
            className="flex items-center justify-between gap-2.5 py-2 pl-3.5 pr-2 lg:justify-start lg:gap-4 lg:py-2.5 lg:pl-[18px] lg:pr-2.5"
            style={{
              background: "var(--strip-bg)",
              borderTop: "1px solid var(--key-border)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
            }}
          >
            {many ? counter : <span className="lg:hidden" />}
            <span className="hidden min-w-0 flex-1 flex-col gap-1.5 lg:flex">
              <span className="truncate text-[14px] leading-[1.4] text-fg">{current.caption}</span>
              {many && (
                <span aria-hidden="true" className="inline-flex gap-[5px]">
                  {media.map((_, i) => (
                    <span
                      key={i}
                      className="block h-[3px] w-[22px] rounded-sm"
                      style={
                        i === index
                          ? { background: "var(--accent)", boxShadow: "var(--segment-glow)" }
                          : { background: "var(--line)" }
                      }
                    />
                  ))}
                </span>
              )}
            </span>
            <span className="flex gap-2">
              {fullSize}
              {prevNext}
            </span>
          </div>
        </div>
      </div>

      {/* Phones: caption and dots under the case */}
      <div className="mt-3.5 flex items-center justify-between gap-3 lg:hidden">
        <span className="text-[14px] leading-[1.45] text-muted">{current.caption}</span>
        {many && (
          <span aria-hidden="true" className="inline-flex flex-none items-center gap-2">
            {media.map((_, i) => (
              <span
                key={i}
                className={cn("block h-1.5 rounded-[3px]", i === index ? "w-4" : "w-1.5")}
                style={{ background: i === index ? "var(--accent)" : "var(--line)" }}
              />
            ))}
          </span>
        )}
      </div>

      {/* Desktop: thumbnail tray, lined up with the stage */}
      {many && (
        <ul className="mt-[18px] hidden grid-cols-5 gap-2.5 pl-[47px] lg:grid">
          {media.map((item, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "relative block aspect-[4/3] w-full overflow-hidden rounded",
                  i === index ? "border-2 border-accent" : "border border-line opacity-[0.72] hover:opacity-100"
                )}
                style={{ background: "var(--ph-tile)" }}
              >
                {item.src ? (
                  <Image src={item.src} alt="" fill sizes="120px" className="object-cover" />
                ) : (
                  <span className="placeholder-haze absolute inset-0" />
                )}
                {item.kind === "video" && (
                  <span className="frosted absolute left-1/2 top-1/2 flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-fg">
                    <Play size={12} strokeWidth={2} aria-hidden="true" className="ml-0.5" />
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Announce slide changes to screen readers */}
      <p aria-live="polite" className="sr-only">
        {many ? `Slide ${index + 1} of ${count}: ` : ""}
        {current.caption}
      </p>

      {/* Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setLightbox(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
        aria-label={current.caption || label}
        className="lightbox m-auto w-[min(92vw,calc(88vh*4/3))] max-w-none bg-transparent p-0 text-fg backdrop:bg-black/80"
      >
        {lightbox && (
          <div className="flex flex-col gap-3">
            <div className="flex justify-end">
              <button type="button" onClick={closeLightbox} aria-label="Close" className="key">
                <X {...iconProps} />
              </button>
            </div>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md" style={{ background: "var(--ph-tile)" }}>
              {current.kind === "video" && current.youtubeId ? (
                <iframe
                  src={youtubeSrc(current.youtubeId)}
                  title={current.alt}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : current.src ? (
                <Image src={current.src} alt={current.alt} fill sizes="92vw" className="object-contain" />
              ) : (
                <Placeholder alt={current.alt} caption={`[${current.alt}]`} className="absolute inset-0" />
              )}
            </div>
            {current.caption && <p className="text-[15px] text-white/80">{current.caption}</p>}
          </div>
        )}
      </dialog>
    </div>
  );
}

function Slide({
  item,
  first,
  playing,
  onPlay,
  tabbable,
}: {
  item: MediaItem;
  first: boolean;
  playing: boolean;
  onPlay: () => void;
  tabbable: boolean;
}) {
  const poster = item.src ? (
    <Image
      src={item.src}
      alt={item.kind === "image" ? item.alt : ""}
      fill
      priority={first}
      sizes="(min-width: 1024px) 640px, 100vw"
      className="object-cover"
    />
  ) : (
    <Placeholder
      alt={item.alt}
      caption={`[${item.alt}]`}
      captionPosition="top-right"
      className="absolute inset-0"
    />
  );

  if (item.kind === "image") return poster;

  if (playing && item.youtubeId) {
    return (
      <iframe
        src={youtubeSrc(item.youtubeId)}
        title={item.alt}
        allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      tabIndex={tabbable ? 0 : -1}
      aria-label={`Play video: ${item.alt}`}
      className="group absolute inset-0 block h-full w-full"
    >
      {poster}
      <span className="frosted absolute left-4 top-3.5 inline-flex items-center gap-2 rounded-[2px] px-2.5 py-1.5 text-[11px] tracking-[0.2em] text-fg [font-stretch:125%]">
        <span className="glow-dot" aria-hidden="true" />
        demo video
      </span>
      <span
        aria-hidden="true"
        className="frosted absolute left-1/2 top-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-fg transition-transform group-hover:scale-105 lg:size-[84px]"
        style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.10), 0 0 0 8px rgba(133,183,235,0.10)" }}
      >
        <Play size={28} strokeWidth={1.75} className="ml-1" />
      </span>
    </button>
  );
}

/** An action that plays a slide in the jewel case (e.g. "watch the demo"). */
export function playSlide(slide: number) {
  window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: slide }));
}
