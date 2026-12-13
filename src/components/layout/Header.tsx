"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/content";
import { images } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const cinematicRoutes = new Set(["/", "/przestrzenie", "/realizacje", "/kontakt"]);

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  const overCinematic =
    cinematicRoutes.has(pathname) && !scrolled && !open;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const logo = overCinematic ? images.logo.white : images.logo.black;

  return (
    <header
      className={cn(
        "no-print sticky top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter,color] duration-300",
        overCinematic
          ? "border-white/20 bg-anthracite/40 text-paper backdrop-blur-xl supports-[backdrop-filter]:bg-anthracite/35"
          : "border-border-light/80 bg-paper/95 text-ink shadow-[0_1px_0_rgba(0,0,0,0.04)] backdrop-blur-md",
      )}
    >
      <div className="container-site flex h-16 items-center justify-between gap-4 md:h-[4.5rem]">
        <Link
          href="/"
          className="relative flex h-9 w-[148px] items-center sm:h-10 sm:w-[170px]"
          aria-label="Hala Radość — strona główna"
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
          className="hidden items-center gap-1 lg:flex"
          aria-label="Główna nawigacja"
        >
          {navigation.map((item) => {
            const active =
              item.match.startsWith("/") &&
              !item.match.includes("#") &&
              pathname === item.match;
            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "rounded-[2px] px-3 py-2 text-sm font-medium transition-colors",
                  overCinematic
                    ? active
                      ? "text-white"
                      : "text-white/80 hover:bg-white/10 hover:text-white"
                    : active
                      ? "text-amarant"
                      : "text-ink/80 hover:bg-ink/5 hover:text-ink",
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Button
            href="/#konfigurator"
            className="inline-flex shrink-0 whitespace-nowrap px-3 text-xs sm:px-5 sm:text-sm"
            variant="primary"
          >
            Zapytaj o termin
          </Button>
          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-[2px] lg:hidden",
              overCinematic
                ? "border border-white/25 bg-white/10 text-paper"
                : "border border-border-light bg-warm-white text-ink",
            )}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Zamknij menu" : "Otwórz menu"}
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
            aria-label="Menu mobilne"
          >
            {navigation.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="rounded-[2px] px-3 py-3 text-base font-medium text-ink hover:bg-ink/5"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Button
              href="/#konfigurator"
              className="mt-2 w-full"
              onClick={() => setOpen(false)}
            >
              Zapytaj o termin
            </Button>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
