import { LANG_STORAGE_KEY } from "@/data/i18n";

/**
 * Blocking head script — sets lang before first paint.
 * Always boots (hides body) when locale is not the SSR default "pl",
 * so React can swap to EN before the first visible paint.
 */
export const localeBootScript = `(function(){try{var k=${JSON.stringify(LANG_STORAGE_KEY)};var q=new URLSearchParams(location.search).get("lang");var l=(q==="en"||q==="pl")?q:localStorage.getItem(k);if(l!=="en"&&l!=="pl")l="pl";document.documentElement.lang=l;document.documentElement.setAttribute("data-locale",l);if(l!=="pl"){document.documentElement.classList.add("locale-boot");}}catch(e){document.documentElement.setAttribute("data-locale","pl");}})();`;
