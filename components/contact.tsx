import { profile } from "@/lib/content";

export function Contact() {
  const { email, phone, phoneDigits, linkedin, github } = profile.contacts;

  return (
    <section id="contact" className="shell pb-14 pt-16 md:pt-24">
      <h2 className="condensed settle text-section">Contact</h2>
      <p className="mt-6 max-w-[48ch] text-xl leading-snug text-muted">
        Hiring, or have something that needs building? Email is the quickest way
        to reach me.
      </p>
      <a
        href={`mailto:${email}`}
        className="condensed mt-8 inline-block break-all text-[clamp(1.9rem,6.6vw,5.5rem)] leading-none text-glass transition-opacity hover:opacity-80"
      >
        {email}
      </a>
      <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-lg">
        <a href={`tel:${phoneDigits}`} className="text-link">
          {phone}
        </a>
        <a href={linkedin} className="text-link">
          LinkedIn
        </a>
        <a href={github} className="text-link">
          GitHub
        </a>
      </div>
    </section>
  );
}
