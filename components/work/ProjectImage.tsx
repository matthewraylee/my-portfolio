import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

type ProjectImageProps = {
  project: Project;
  /** Responsive `sizes` for next/image once a real image exists. */
  sizes: string;
  /** Show the bracketed alt text on the placeholder. */
  showCaption?: boolean;
  captionClassName?: string;
  priority?: boolean;
  className?: string;
};

/** A project's card thumbnail: `cardImage` if set, else media[0] (a video's poster), else the placeholder. */
export function ProjectImage({
  project,
  sizes,
  showCaption = true,
  captionClassName,
  priority,
  className,
}: ProjectImageProps) {
  const first = project.media[0];
  const { src, alt } = project.cardImage ?? { src: first?.src ?? null, alt: first?.alt ?? project.title };

  if (!src) {
    return (
      <Placeholder
        alt={alt}
        caption={showCaption ? `[${alt}]` : undefined}
        captionClassName={captionClassName}
        className={className}
      />
    );
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}
