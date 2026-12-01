"use client";

import { ArrowRight } from "lucide-react";
import { playSlide } from "@/components/work/JewelCase";
import type { ProjectAction } from "@/content/projects/types";
import { cn } from "@/lib/utils";

const base =
  "button-label inline-flex min-h-12 items-center justify-center gap-3.5 transition-colors duration-150";
const primary =
  "w-full rounded-[2px] border border-fg px-5 text-fg hover:bg-fg hover:text-bg lg:w-auto";
const secondary =
  "w-full px-1.5 text-fg underline decoration-underline decoration-1 underline-offset-[7px] hover:decoration-fg lg:w-auto";

/** Up to two buttons under the spec: the first outlined, the second underlined. */
export function ProjectActions({ actions }: { actions: ProjectAction[] }) {
  return (
    <div className="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap lg:gap-3">
      {actions.slice(0, 2).map((action, i) => {
        const external = /^https?:/.test(action.href);
        return (
          <a
            key={action.label}
            href={action.href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            onClick={
              action.playSlide
                ? (e) => {
                    e.preventDefault();
                    playSlide(action.playSlide! - 1);
                    document
                      .getElementById(`slide-${action.playSlide}`)
                      ?.closest('[aria-roledescription="carousel"]')
                      ?.scrollIntoView({ block: "center", behavior: "smooth" });
                  }
                : undefined
            }
            className={cn(base, i === 0 ? primary : secondary)}
          >
            {action.label}
            {i === 0 && <ArrowRight size={18} strokeWidth={1.75} aria-hidden="true" />}
          </a>
        );
      })}
    </div>
  );
}
