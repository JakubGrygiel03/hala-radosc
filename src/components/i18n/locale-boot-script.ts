import { LANG_STORAGE_KEY } from "@/data/i18n";

/**
 * Blocking head script — sets lang before first paint.
 * Resolution order matches resolveClientLocale() in locale-resolve.ts:
 * a) ?lang → b) localStorage → c) navigator (bots → pl) → d) pl
 * Detected navigator locale is NOT written to localStorage.
 * Always boots (hides body) when locale is not the SSR default "pl".
 */
export const localeBootScript = `(function(){try{var k=${JSON.stringify(LANG_STORAGE_KEY)};var q=new URLSearchParams(location.search).get("lang");var l;if(q==="en"||q==="pl"){l=q;}else{try{l=localStorage.getItem(k);}catch(e1){l=null;}if(l!=="en"&&l!=="pl"){var ua=navigator.userAgent||"";if(/googlebot|bingbot|slurp|duckduckbot|baiduspider|yandexbot|facebookexternalhit|twitterbot|linkedinbot|embedly|quora link preview|pinterest|applebot|semrushbot|ahrefsbot|rogerbot|dotbot|mj12bot|lighthouse|chrome-lighthouse|pagespeed/i.test(ua)){l="pl";}else{var langs=navigator.languages;var primary=(langs&&langs.length?langs[0]:navigator.language)||"";if(!primary){l="pl";}else{l=String(primary).toLowerCase().indexOf("pl")===0?"pl":"en";}}}}document.documentElement.lang=l;document.documentElement.setAttribute("data-locale",l);if(l!=="pl"){document.documentElement.classList.add("locale-boot");}}catch(e){document.documentElement.lang="pl";document.documentElement.setAttribute("data-locale","pl");}})();`;
