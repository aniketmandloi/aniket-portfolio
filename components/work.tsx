import type { CSSProperties } from "react";
import { projects, smallProjects, type Project } from "@/lib/content";
import { ProjectShot } from "./project-shot";

const astackSteps = [
  "chart",
  "grill",
  "spec",
  "slice",
  "build",
  "review",
  "pr",
  "ship",
  "retro",
];

export function Work() {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="work" className="shell py-16 md:py-24">
      <h2 className="condensed settle text-section">Work</h2>

      <div className="mt-10 space-y-20 md:mt-14 md:space-y-28">
        {featured.map((project) => (
          <article
            key={project.name}
            className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10"
          >
            <div className="lg:col-span-8">
              <Shot
                project={project}
                sizes="(max-width: 1024px) 100vw, 820px"
              />
            </div>
            <div className="lg:col-span-4">
              <Details project={project} large />
            </div>
          </article>
        ))}
      </div>

      <div className="mt-20 grid gap-x-10 gap-y-16 md:mt-28 md:grid-cols-2 md:gap-y-20">
        {rest.map((project) => (
          <article key={project.name}>
            <Shot project={project} sizes="(max-width: 768px) 100vw, 600px" />
            <div className="mt-6">
              <Details project={project} />
            </div>
          </article>
        ))}
      </div>

      <h3 className="condensed settle mt-24 text-4xl md:mt-32">Smaller builds</h3>
      <div className="mt-8 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {smallProjects.map((project) => (
          <article key={project.name}>
            <ProjectShot
              src={project.image}
              name={project.name}
              href={project.link.href}
              sizes="(max-width: 640px) 100vw, 400px"
            />
            <h4 className="mt-4 text-lg font-semibold">{project.name}</h4>
            <p className="mt-1 leading-relaxed text-muted">{project.summary}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Shot({ project, sizes }: { project: Project; sizes: string }) {
  if (project.image && project.link) {
    return (
      <ProjectShot
        src={project.image}
        name={project.name}
        href={project.link.href}
        sizes={sizes}
      />
    );
  }

  return (
    <ol
      aria-label={`${project.name} steps, in order`}
      className="steps condensed flex aspect-[16/10] flex-wrap content-center gap-x-[0.45em] rounded-xl bg-surface p-6 text-[clamp(2.25rem,9.5vw,3.5rem)] leading-[1.08] md:p-10 md:text-[clamp(2.25rem,4.6vw,4.25rem)]"
    >
      {astackSteps.map((step, i) => (
        <li key={step} style={{ "--i": i } as CSSProperties}>
          {step}
        </li>
      ))}
    </ol>
  );
}

function Details({
  project,
  large = false,
}: {
  project: Project;
  large?: boolean;
}) {
  return (
    <>
      <div className="flex items-baseline justify-between gap-4">
        <h3 className={`condensed ${large ? "text-5xl" : "text-3xl"}`}>
          {project.name}
        </h3>
        <span className="shrink-0 text-muted">{project.period}</span>
      </div>
      <p className={`mt-3 leading-snug ${large ? "text-xl" : "text-lg"}`}>
        {project.tagline}
      </p>
      <p className="mt-3 max-w-[62ch] leading-relaxed text-muted">
        {project.summary}
      </p>
      <p className="mt-4 max-w-[62ch] text-[15px] text-muted">
        Built with {project.stack.join(", ")}.
      </p>
      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 font-medium">
        {[project.link, project.source].map(
          (link) =>
            link && (
              <a
                key={link.href}
                href={link.href}
                aria-label={
                  link === project.source
                    ? `${project.name} source on GitHub`
                    : undefined
                }
                className="text-link"
              >
                {link.label}
              </a>
            )
        )}
      </div>
    </>
  );
}
