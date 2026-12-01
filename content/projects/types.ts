import type { TagId } from "../tags";

export type MediaItem = {
  kind: "image" | "video";
  src: string | null; // image path; for a video, its poster image. null = placeholder
  alt: string;
  caption: string;
  youtubeId?: string; // video only
};

export type ProjectAction = {
  label: string;
  href: string;
  /** Plays this slide (1-based) instead of following the link. */
  playSlide?: number;
};

export type Project = {
  slug: string;
  published: boolean; // false = hidden everywhere: lists, pages, sitemap
  date: string; // "YYYY-MM", for sorting /work newest first
  title: string;
  org: string; // card label, shown as "org · year"
  year: string; // shown on cards and in the spec table
  cardLine: string; // the one line on cards
  summary: string; // one-line summary at the top of the page
  /** Short label on the jewel case's spine, e.g. "garbedge · uw foster msis · 2025". */
  spineLabel: string;
  spec: {
    role: string;
    tools: string[];
    result: string;
    team?: string;
  };
  problem: string[]; // paragraphs
  approach: { label: string; text: string }[];
  result: string[]; // paragraphs
  links?: { label: string; href: string }[];
  actions?: ProjectAction[]; // up to two buttons under the spec: first is the outlined one
  media: MediaItem[]; // slide order; media[0] is also the card thumbnail
  /** Optional card-only thumbnail (homepage and /work) that overrides media[0]. */
  cardImage?: { src: string; alt: string };
  highlights?: {
    title: string; // label above the tiles, e.g. "recognition" or "at a glance"
    items: { label: string; value: string; note: string }[]; // at most two tiles
  };
  tags: TagId[];
};
