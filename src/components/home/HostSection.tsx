import Image from "next/image";
import { church } from "@/data/church";
import { hostContent } from "@/data/content";
import { images } from "@/data/images";
import { SectionHeading } from "@/components/ui/SectionHeading";

const socialLinks = [
  { label: "radosckosciol.org", href: church.website },
  { label: "YouTube", href: church.social.youtube.url },
  { label: "Instagram", href: church.social.instagram.url },
  { label: "Facebook", href: church.social.facebook.url },
];

export function HostSection() {
  return (
    <section
      id="gospodarz"
      className="section-anchor bg-warm-white"
      aria-labelledby="gospodarz-title"
    >
      <div className="container-site grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[4/5] overflow-hidden rounded-[2px] sm:aspect-[4/3]">
          <Image
            src={images.heroExterior.src}
            alt={images.heroExterior.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>

        <div>
          <SectionHeading
            id="gospodarz-title"
            title={hostContent.title}
            description={hostContent.body}
          />

          <aside className="mt-10 border-t border-border-light pt-8">
            <p className="font-display text-xl font-semibold text-ink">
              {church.sundayService.label}
            </p>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {church.sundayService.description}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-amarant hover:text-amarant-hover"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
