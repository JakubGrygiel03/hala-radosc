"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

type Variant = "cinematic" | "light" | "dark";
type Mode = "full" | "compact";

type Props = {
  variant?: Variant;
  mode?: Mode;
  className?: string;
};

const shellStyles: Record<Variant, string> = {
  cinematic: "border border-white/25 bg-anthracite/45 backdrop-blur-md",
  light: "border border-border-light bg-warm-white",
  dark: "border border-white/15 bg-white/5",
};

const inactiveStyles: Record<Variant, string> = {
  cinematic: "text-white/80",
  light: "text-ink/75",
  dark: "text-muted-dark",
};

const compactTextStyles: Record<Variant, string> = {
  cinematic: "text-paper",
  light: "text-ink",
  dark: "text-paper",
};

export function LanguageSwitch({
  variant = "light",
  mode = "full",
  className,
}: Props) {
  const { locale, localeReady, toggleLocale, t } = useLanguage();
  const nextLocale = locale === "pl" ? "EN" : "PL";
  const ariaLabel = `${t.common.languageSwitch} (${nextLocale})`;

  if (mode === "compact") {
    return (
      <button
        type="button"
        onClick={toggleLocale}
        aria-label={ariaLabel}
        className={cn(
          "inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-[2px] text-xs font-semibold tracking-wide uppercase transition-[transform,opacity,box-shadow] duration-200 ease-out hover:opacity-95 hover:shadow-[0_0_0_1px_rgba(183,73,45,0.35)] active:scale-[0.97] focus-visible:outline-offset-2",
          shellStyles[variant],
          compactTextStyles[variant],
          !localeReady && "pointer-events-none",
          className,
        )}
      >
        {nextLocale}
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleLocale}
      aria-label={ariaLabel}
      className={cn(
        "relative inline-grid h-9 shrink-0 cursor-pointer grid-cols-2 items-center rounded-[2px] p-0.5 transition-[transform,opacity,box-shadow] duration-200 ease-out hover:opacity-95 hover:shadow-[0_0_0_1px_rgba(183,73,45,0.35)] active:scale-[0.97] focus-visible:outline-offset-2",
        shellStyles[variant],
        !localeReady && "pointer-events-none",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-[2px] bg-amarant shadow-[0_1px_6px_rgba(183,73,45,0.35)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
          locale === "en" && "translate-x-full",
        )}
      />
      <span
        aria-hidden
        className={cn(
          "relative z-10 inline-flex h-full min-w-[2.25rem] items-center justify-center px-2.5 text-xs font-semibold tracking-wide uppercase transition-colors duration-300",
          locale === "pl" ? "text-white" : inactiveStyles[variant],
        )}
      >
        pl
      </span>
      <span
        aria-hidden
        className={cn(
          "relative z-10 inline-flex h-full min-w-[2.25rem] items-center justify-center px-2.5 text-xs font-semibold tracking-wide uppercase transition-colors duration-300",
          locale === "en" ? "text-white" : inactiveStyles[variant],
        )}
      >
        en
      </span>
    </button>
  );
}
