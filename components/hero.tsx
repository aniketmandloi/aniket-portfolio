import Image from "next/image";
import { profile } from "@/lib/content";

export function Hero() {
  return (
    <section
      id="top"
      className="shell grid gap-10 overflow-x-clip pb-20 pt-6 md:grid-cols-12 md:items-end md:gap-6 md:pb-28 md:pt-8"
    >
      <div className="md:col-span-7">
        <h1 className="condensed -ml-[0.04em] text-name md:text-name-wide">
          <span className="name-line block">Aniket</span>{" "}
          <span className="name-line block [--delay:120ms]">Mandloi</span>
        </h1>
        <p className="hero-text mt-8 max-w-[34ch] [--delay:450ms] text-xl leading-snug md:mt-10 md:text-[1.7rem]">
          {profile.headline}
        </p>
        <p className="hero-text mt-5 text-lg text-muted [--delay:540ms]">
          {profile.role} in {profile.location}. {profile.availability}
        </p>
        <div className="hero-text mt-8 flex flex-wrap items-center [--delay:630ms] gap-x-7 gap-y-4 text-lg">
          <a
            href={`mailto:${profile.contacts.email}`}
            className="rounded-full bg-glass px-6 py-3 font-medium text-ground transition-opacity hover:opacity-85"
          >
            Email me
          </a>
          <a href={profile.contacts.github} className="text-link">
            GitHub
          </a>
          <a href={profile.contacts.linkedin} className="text-link">
            LinkedIn
          </a>
        </div>
      </div>

      <Image
        src="/portrait.jpg"
        alt="Aniket Mandloi, smiling, in clear-framed glasses and a dark hoodie"
        width={891}
        height={1039}
        priority
        quality={90}
        sizes="(max-width: 768px) 100vw, 42vw"
        className="portrait order-first h-auto w-full md:order-none md:col-span-5"
      />
    </section>
  );
}
