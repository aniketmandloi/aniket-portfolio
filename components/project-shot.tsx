import Image from "next/image";

export function ProjectShot({
  src,
  name,
  href,
  sizes,
}: {
  src: string;
  name: string;
  href: string;
  sizes: string;
}) {
  return (
    <a
      href={href}
      aria-label={`Visit ${name}`}
      className="shot block overflow-hidden rounded-xl border border-line transition-colors hover:border-glass"
    >
      <Image
        src={src}
        alt={`${name} home page`}
        width={1920}
        height={1200}
        sizes={sizes}
        className="h-auto w-full"
      />
    </a>
  );
}
