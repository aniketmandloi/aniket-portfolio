import { getContributions } from "@/lib/contributions";
import { profile } from "@/lib/content";
import { ContributionCalendar } from "./contribution-calendar";

export async function GithubActivity() {
  const periods = await getContributions();
  if (periods.length === 0) return null;

  return (
    <section id="github" className="shell py-16 md:py-24">
      <h2 className="condensed settle text-section">On GitHub</h2>
      <ContributionCalendar periods={periods} />
      <p className="mt-6 text-muted">
        Updated hourly, private repositories included.{" "}
        <a href={profile.contacts.github} className="text-link text-ink">
          See my GitHub profile
        </a>
      </p>
    </section>
  );
}
