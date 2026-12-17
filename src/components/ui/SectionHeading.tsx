import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Props = {
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  id?: string;
};

export function SectionHeading({
  title,
  description,
  align = "left",
  tone = "light",
  className,
  id,
}: Props) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      <h2
        id={id}
        className={cn(
          "font-display text-balance text-[clamp(1.85rem,3.6vw,3rem)] font-semibold leading-[1.12]",
          tone === "dark" ? "text-paper" : "text-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed md:text-lg",
            tone === "dark" ? "text-muted-dark" : "text-muted",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
