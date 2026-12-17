import Image from "next/image";
import { cn, polishOrphans } from "@/lib/utils";

type Props = {
  title: string;
  subtitle: string;
  image: { src: string; alt: string };
  actions: React.ReactNode;
  meta?: string;
  className?: string;
  size?: "page" | "home";
  imagePosition?: string;
};

export function CinematicHero({
  title,
  subtitle,
  image,
  actions,
  meta,
  className,
  size = "page",
  imagePosition = "center center",
}: Props) {
  return (
    <section
      className={cn(
        "relative isolate -mt-16 overflow-hidden bg-anthracite text-paper md:-mt-[4.5rem]",
        className,
      )}
    >
      <div className="absolute inset-0 -z-10">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          unoptimized={image.src.startsWith("data:")}
          className="hero-media object-cover"
          style={{ objectPosition: imagePosition }}
        />
        <div className="scrim-hero absolute inset-0" aria-hidden />
      </div>

      <div
        className={cn(
          "container-site flex flex-col justify-end",
          size === "home"
            ? "min-h-[min(68svh,36rem)] pb-10 pt-24 md:min-h-[min(72svh,40rem)] md:pb-12 md:pt-28"
            : "min-h-[min(48svh,26rem)] pb-9 pt-24 md:min-h-[min(52svh,30rem)] md:pb-11 md:pt-28",
        )}
      >
        <div className="hero-copy max-w-2xl">
          <h1 className="font-display text-balance text-[clamp(1.85rem,4.6vw,3.35rem)] font-semibold leading-[1.08] tracking-tight text-white [text-shadow:0_1px_18px_rgba(0,0,0,0.55)]">
            {polishOrphans(title)}
          </h1>
          <p className="mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/90 md:text-lg [text-shadow:0_1px_12px_rgba(0,0,0,0.45)]">
            {polishOrphans(subtitle)}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            {actions}
          </div>
        </div>

        {meta ? (
          <p className="hero-meta mt-8 border-t border-white/25 pt-4 text-sm tracking-[0.06em] text-white/90 md:mt-9 [text-shadow:0_1px_10px_rgba(0,0,0,0.4)]">
            {meta}
          </p>
        ) : null}
      </div>
    </section>
  );
}
