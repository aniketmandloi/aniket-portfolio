import Image from "next/image";
import { education, skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section
      id="skills"
      className="shell grid gap-12 py-16 md:grid-cols-12 md:gap-6 md:py-24"
    >
      <div className="md:col-span-4">
        <h2 className="condensed text-section">Skills</h2>
        <Image
          src="/workspace.jpg"
          alt="Aniket's desk at night, with code open on a monitor and a laptop"
          width={1242}
          height={1657}
          sizes="(max-width: 768px) 100vw, 360px"
          className="mt-10 h-auto w-full rounded-xl md:mt-14 md:max-w-[340px]"
        />
      </div>

      <div className="md:col-span-8 md:pt-[8.25rem]">
        <dl>
          {skillGroups.map((group) => (
            <div
              key={group.label}
              className="grid gap-1 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6"
            >
              <dt className="text-muted">{group.label}</dt>
              <dd className="text-lg leading-relaxed">
                {group.items.join(", ")}
              </dd>
            </div>
          ))}
          <div className="grid gap-1 border-t border-line py-5 sm:grid-cols-[13rem_1fr] sm:gap-6">
            <dt className="text-muted">Education</dt>
            <dd className="text-lg leading-relaxed">
              {education.degree}, {education.period}
              <span className="block text-base text-muted">
                {education.school}, {education.location}
              </span>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
