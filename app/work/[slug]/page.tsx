import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { JewelCase } from "@/components/work/JewelCase";
import { ProjectActions } from "@/components/work/ProjectActions";
import { ProjectImage } from "@/components/work/ProjectImage";
import { getNextProject, getProject, getPublishedProjects } from "@/content/projects";
import type { Project } from "@/content/projects";
import { site } from "@/content/site";

// Only published projects get pages; anything else is the 404 page.
export const dynamicParams = false;

export function generateStaticParams() {
  return getPublishedProjects().map((project) => ({ slug: project.slug }));
}

type ProjectPageProps = {
  // Next.js 15: params is a Promise.
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const first = project.media[0];
  const ogImage = first?.kind === "image" && first.src ? first.src : undefined;
  return {
    title: `${project.title} · Matthew Ray Lee`,
    description: project.summary,
    ...(ogImage ? { openGraph: { images: [{ url: ogImage, alt: first.alt }] } } : {}),
  };
}

const storyHeading =
  "m-0 flex items-baseline gap-3.5 text-[20px] font-bold tracking-[-0.01em] lg:text-[24px]";
const storyNumber = "numerals text-[15px] text-accent lg:text-[16px]";
const storyText = "max-w-[680px] text-[17px] leading-[1.65] text-fg lg:text-[18px]";

/** The jewel case project page (work section handoff, Nov 24, section 4). */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const next = getNextProject(project.slug);
  const { work } = site;

  const specRows = [
    { term: work.spec.role, value: project.spec.role },
    { term: work.spec.tools, value: project.spec.tools.join(" · ") },
    { term: work.spec.year, value: project.year },
    { term: work.spec.result, value: project.spec.result },
    ...(project.spec.team ? [{ term: work.spec.team, value: project.spec.team }] : []),
  ];

  return (
    <article aria-labelledby="project-title" className="wrap pt-2 lg:pt-4">
      <Link
        href="/work"
        className="button-label inline-flex min-h-11 items-center gap-2.5 text-fg hover:text-accent"
      >
        <ArrowLeft size={18} strokeWidth={1.75} aria-hidden="true" />
        {work.backLink}
      </Link>

      {/* Phones: one column, the case first. Desktop: 5fr | 7fr, then a second row 112px below. */}
      <div className="mt-3 grid grid-cols-1 lg:mt-7 lg:grid-cols-[5fr_7fr] lg:gap-x-16">
        {/* The jewel case */}
        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <JewelCase media={project.media} spineLabel={project.spineLabel} label={`${project.title} media`} />
        </div>

        {/* Title block, spec, actions */}
        <div className="mt-9 flex min-w-0 flex-col gap-7 lg:col-start-1 lg:row-start-1 lg:mt-0 lg:gap-8">
          <div className="flex flex-col gap-4 lg:gap-5">
            <p className="label">
              {project.org} · {project.year}
            </p>
            <h1 id="project-title" className="type-h2">
              {project.title}
            </h1>
            <p className="max-w-[760px] text-[19px] leading-[1.5] tracking-[-0.01em] text-fg lg:max-w-[460px] lg:text-[21px]">
              {project.summary}
            </p>
          </div>

          <dl className="m-0">
            {specRows.map((row) => (
              <div key={row.term} className="grid grid-cols-[92px_1fr] gap-4 border-t border-line py-3.5">
                <dt className="label pt-[3px]">{row.term}</dt>
                <dd className="m-0 text-[15px] leading-[1.5] text-fg">{row.value}</dd>
              </div>
            ))}
          </dl>

          {project.actions && project.actions.length > 0 && <ProjectActions actions={project.actions} />}
        </div>

        {/* Problem / Approach / Result (+ links on desktop) */}
        <div className="mt-14 min-w-0 lg:col-start-2 lg:row-start-2 lg:mt-28">
          <Story project={project} />
          {project.links && (
            <div className="hidden lg:block">
              <Links project={project} label={work.sections.links} />
            </div>
          )}
        </div>

        {/* Highlights: sticky on desktop, stacked under the story on phones */}
        {project.highlights && (
          <div className="mt-10 self-start lg:sticky lg:top-8 lg:col-start-1 lg:row-start-2 lg:mt-28">
            <Highlights highlights={project.highlights} />
          </div>
        )}

        {project.links && (
          <div className="lg:hidden">
            <Links project={project} label={work.sections.links} />
          </div>
        )}
      </div>

      {next && <NextProject project={next} label={work.nextProject} />}
    </article>
  );
}

function Story({ project }: { project: Project }) {
  const { sections } = site.work;
  return (
    <div className="flex flex-col gap-10 lg:gap-14">
      <section aria-labelledby="problem" className="flex flex-col gap-4">
        <h2 id="problem" className={storyHeading}>
          <span className={storyNumber}>01</span>
          {sections.problem}
        </h2>
        {project.problem.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className={storyText}>
            {paragraph}
          </p>
        ))}
      </section>

      <section aria-labelledby="approach" className="flex flex-col gap-4">
        <h2 id="approach" className={storyHeading}>
          <span className={storyNumber}>02</span>
          {sections.approach}
        </h2>
        <ul className="flex max-w-[680px] flex-col gap-[18px]">
          {project.approach.map((item) => (
            <li key={item.label} className={storyText}>
              <strong className="font-bold">{item.label}</strong> {item.text}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="result" className="flex flex-col gap-4">
        <h2 id="result" className={storyHeading}>
          <span className={storyNumber}>03</span>
          {sections.result}
        </h2>
        {project.result.map((paragraph) => (
          <p key={paragraph.slice(0, 32)} className={storyText}>
            {paragraph}
          </p>
        ))}
      </section>
    </div>
  );
}

function Highlights({ highlights }: { highlights: NonNullable<Project["highlights"]> }) {
  return (
    <div className="flex flex-col gap-5">
      <h2 className="label hidden lg:block">{highlights.title}</h2>
      <h2 className="sr-only lg:hidden">{highlights.title}</h2>
      <ul className="grid gap-3 lg:gap-4">
        {highlights.items.slice(0, 2).map((item) => (
          <li
            key={item.label}
            className="flex flex-col gap-2.5 rounded-md border border-line bg-surface p-5 lg:p-[26px]"
            style={{ boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)" }}
          >
            <span className="flex items-center gap-2.5">
              <span className="glow-dot" aria-hidden="true" />
              <span className="label">{item.label}</span>
            </span>
            <span className="text-[34px] font-extrabold leading-none tracking-[-0.03em] lg:text-[44px]">
              {item.value}
            </span>
            <span className="text-[15px] text-muted">{item.note}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Links({ project, label }: { project: Project; label: string }) {
  return (
    <section aria-label={label} className="mt-12 flex flex-col gap-3">
      <h2 className="label">{label}</h2>
      <ul>
        {project.links!.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 text-[16px] text-fg underline decoration-underline underline-offset-[6px] transition-colors hover:decoration-fg"
            >
              {link.label}
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" className="text-muted" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

function NextProject({ project, label }: { project: Project; label: string }) {
  return (
    <nav aria-label={label} className="mb-14 mt-14 lg:mb-28 lg:mt-24">
      <Link
        href={`/work/${project.slug}`}
        className="group flex items-center gap-4 rounded-md border border-line bg-surface p-4 text-fg transition-colors hover:border-fg lg:gap-8 lg:p-7"
      >
        <ProjectImage
          project={project}
          sizes="192px"
          showCaption={false}
          className="aspect-[4/3] w-24 flex-none rounded-md border border-line lg:w-48"
        />
        <span className="flex min-w-0 flex-1 flex-col gap-1.5 lg:gap-2.5">
          <span className="label">{label}</span>
          <span className="text-[22px] font-extrabold leading-[1.05] tracking-[-0.03em] lg:text-[40px]">
            {project.title}
          </span>
          <span className="text-[14px] lowercase text-muted lg:text-[15px]">
            {project.org} · {project.year}
          </span>
        </span>
        <ArrowRight
          size={32}
          strokeWidth={1.75}
          aria-hidden="true"
          className="hidden flex-none text-accent transition-transform group-hover:translate-x-1 lg:block"
        />
      </Link>
    </nav>
  );
}
