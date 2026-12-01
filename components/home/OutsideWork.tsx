import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { site } from "@/content/site";
import { features } from "@/site.config";
import { cn } from "@/lib/utils";

/**
 * Outside work, interim version (Dec 1): the line plus a grid of three
 * photos. Phones: the first photo full width (1:1), the other two side by
 * side (4:5). Desktop: three 4:5 photos in a row. The "take a look" button
 * shows only once /outside-work exists (features.outsideWorkPage).
 */
export function OutsideWork() {
  const { outsideWork } = site;

  return (
    <section
      id="outside-work"
      aria-labelledby="outside-work-label"
      className="wrap section-space"
    >
      <SectionLabel id="outside-work-label">{outsideWork.label}</SectionLabel>

      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <h3 className="type-h2 max-w-[560px]">{outsideWork.line}</h3>
        {features.outsideWorkPage && (
          <ButtonLink href={outsideWork.cta.href} className="w-full lg:w-auto">
            {outsideWork.cta.label}
          </ButtonLink>
        )}
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 lg:mt-10 lg:grid-cols-3 lg:gap-4">
        {outsideWork.photos.map((photo, i) => (
          <li
            key={photo.src}
            className={cn(
              "relative overflow-hidden rounded-md border border-line",
              i === 0 ? "col-span-2 aspect-square lg:col-span-1 lg:aspect-[4/5]" : "aspect-[4/5]"
            )}
            style={{ background: "var(--ph-tile)" }}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes={i === 0 ? "(min-width: 1024px) 390px, 100vw" : "(min-width: 1024px) 390px, 50vw"}
              className="object-cover"
              style={{ objectPosition: photo.position }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
