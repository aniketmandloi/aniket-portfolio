import { experience } from "@/lib/content";

export function ExperienceList() {
  return (
    <section id="experience" className="shell py-16 md:py-24">
      <h2 className="condensed text-section">Experience</h2>

      <div className="mt-10 md:mt-14">
        {experience.map((job) => (
          <article
            key={job.company + job.period}
            className="grid gap-5 border-t border-line py-10 md:grid-cols-12 md:gap-6"
          >
            <div className="md:col-span-4">
              <h3 className="text-xl font-semibold">{job.company}</h3>
              <p className="mt-1">{job.role}</p>
              <p className="mt-3 text-muted">{job.period}</p>
              <p className="text-muted">{job.location}</p>
            </div>

            <div className="md:col-span-8">
              {job.project && (
                <p className="condensed mb-4 text-3xl">{job.project}</p>
              )}
              <ul className="max-w-[68ch] list-disc space-y-3 pl-5 text-[17px] leading-relaxed marker:text-glass">
                {job.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
              {job.links && (
                <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-medium">
                  {job.links.map((link) => (
                    <a key={link.href} href={link.href} className="text-link">
                      {link.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
