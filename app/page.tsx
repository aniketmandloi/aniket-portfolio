import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { Work } from "@/components/work";
import { ExperienceList } from "@/components/experience-list";
import { GithubActivity } from "@/components/github-activity";
import { Skills } from "@/components/skills";
import { Contact } from "@/components/contact";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Work />
        <ExperienceList />
        <GithubActivity />
        <Skills />
        <Contact />
      </main>
    </>
  );
}
