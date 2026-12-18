"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Menu, X } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { navigation } from "@/data/content";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const cinematicRoutes = new Set([
  "/",
  "/przestrzenie",
  "/realizacje",
  "/wynajem",
]);

function subscribeScroll(onStoreChange: () => void) {
  window.addEventListener("scroll", onStoreChange, { passive: true });
  window.addEventListener("resize", onStoreChange);
  return () => {
    window.removeEventListener("scroll", onStoreChange);
    window.removeEventListener("resize", onStoreChange);
  };
}

function getScrollScrolled() {
  return window.scrollY > 4;
}

export function Header() {
  const { t, locale } = useLanguage();
  const pathname = usePathname();
  const scrolled = useSyncExternalStore(
    subscribeScroll,
    getScrollScrolled,
    () => false,
  );
  const [open, setOpen] = useState(false);

  const normalizedPath =
    pathname.length > 1 && pathname.endsWith("/")
      ? pathname.slice(0, -1)
      : pathname;

  const overCinematic =
    cinematicRoutes.has(normalizedPath) && !scrolled && !open;

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const logo = overCinematic ? images.logo.white : images.logo.black;
  const langVariant = overCinematic ? "cinematic" : "light";
  const ctaShort = locale === "en" ? "Enquire" : "Zapytaj";

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-[60] border-b transition-[background-color,border-color,color] duration-200",
        overCinematic
          ? "border-white/20 bg-anthracite/40 text-paper backdrop-blur-xl supports-[backdrop-filter]:bg-anthracite/35"
          : "border-border-light/80 bg-paper/95 text-ink shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur-md",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-2 min-[380px]:gap-3 md:h-[4.5rem] lg:gap-4">
        <Link
          href="/"
          className="relative flex h-8 w-[96px] min-w-0 shrink items-center min-[380px]:w-[110px] sm:h-10 sm:w-[170px] sm:shrink-0"
          aria-label={t.nav.homeAria}
          onClick={() => setOpen(false)}
        >
          <Image
            src={logo.src}
            alt={logo.alt}
            fill
            className="object-contain object-left"
            sizes="170px"
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-0.5 xl:gap-1 lg:flex"
          aria-label={t.nav.mainNav}
        >
          {navigation.map((item) => {
            const active =
              normalizedPath === item.match ||
              (item.match === "/wynajem" && normalizedPath === "/wynajem");
            return (
              <Link
                key={item.key}
                href={item.href}
                className={cn(
                  "rounded-[2px] px-2 py-2 text-[13px] font-medium whitespace-nowrap transition-colors xl:px-2.5 xl:text-sm",
                  overCinematic
                    ? active
                      ? "text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                    : active
                      ? "text-amarant"
                      : "text-ink/80 hover:bg-ink/5 hover:text-ink",
                )}
              >
                {t.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 min-[380px]:gap-2">
          <LanguageSwitch
            variant={langVariant}
            className="h-11 min-h-11 lg:h-9"
          />
          <Button
            href="/wynajem"
            className="inline-flex shrink px-2 py-2.5 text-xs min-[380px]:px-2.5 sm:px-4 sm:py-3 sm:text-sm lg:px-3 xl:px-5"
            variant="primary"
          >
            <span className="sr-only">{t.nav.checkAvailability}</span>
            <span aria-hidden className="max-[379px]:hidden">
              {t.nav.checkAvailability}
            </span>
            <span aria-hidden className="hidden max-[379px]:inline">
              {ctaShort}
            </span>
          </Button>
          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[2px] lg:hidden",
              overCinematic
                ? "border border-white/25 bg-white/10 text-paper"
                : "border border-border-light bg-warm-white text-ink",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          className="border-t border-border-light bg-paper text-ink lg:hidden"
        >
          <nav
            className="container-site flex flex-col gap-1 py-4"
            aria-label={t.nav.mobileNav}
          >
            {navigation.map((item) => (
              <Link
                key={item.key}
                href={item.href}
                className="rounded-[2px] px-3 py-3 text-base font-medium text-ink hover:bg-ink/5"
                onClick={() => setOpen(false)}
              >
                {t.nav[item.key]}
              </Link>
            ))}
            <Button
              href="/wynajem"
              className="mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              {t.nav.checkAvailability}
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
