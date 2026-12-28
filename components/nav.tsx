import { profile } from "@/lib/content";
import { ThemeToggle } from "./theme-toggle";

const sections = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills", wideOnly: true },
  { id: "contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="sticky top-0 z-50 bg-ground/90 backdrop-blur">
      <div className="shell flex h-16 items-center justify-between gap-4">
        <a href="#top" className="hidden font-medium hover:text-glass sm:block">
          {profile.name}
        </a>
        <nav
          aria-label="Sections"
          className="flex items-center gap-5 text-[15px] sm:ml-auto sm:gap-8"
        >
          {sections.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              className={`py-2 text-muted transition-colors hover:text-ink ${
                section.wideOnly ? "hidden sm:block" : ""
              }`}
            >
              {section.label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
