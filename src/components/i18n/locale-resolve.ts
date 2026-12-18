import { LANG_STORAGE_KEY, type Locale } from "@/data/i18n";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "pl" || value === "en";
}

/** Crawlers / preview bots that must always get Polish at navigator step. */
export function isSearchBot(userAgent: string): boolean {
  return /googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|linkedinbot|embedly|quora link preview|pinterest|applebot|semrushbot|ahrefsbot|rogerbot|dotbot|mj12bot|lighthouse|chrome-lighthouse|pagespeed/i.test(
    userAgent,
  );
}

/**
 * Same order as locale-boot-script:
 * a) ?lang=pl|en
 * b) localStorage (manual choice only)
 * c) navigator (bots → pl; first language starts with pl → pl, else en)
 * d) pl
 */
export function resolveClientLocale(): Locale {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("lang");
    if (isLocale(fromQuery)) return fromQuery;

    const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (isLocale(stored)) return stored;

    const ua = window.navigator.userAgent || "";
    if (isSearchBot(ua)) return "pl";

    const languages = window.navigator.languages;
    const primary =
      languages && languages.length > 0
        ? languages[0]
        : window.navigator.language;
    if (!primary) return "pl";
    return primary.toLowerCase().startsWith("pl") ? "pl" : "en";
  } catch {
    return "pl";
  }
}
