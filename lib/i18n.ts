/**
 * Lightweight bilingual (English / Khmer) support.
 *
 * Both languages are rendered into the static HTML by <T en km />; CSS shows
 * the active one based on <html data-lang>. The choice is remembered in
 * localStorage and applied before first paint by `langInitScript`, so there is
 * no flash and no extra JavaScript bundle per language.
 *
 * Rule of thumb for content: translate sentences and descriptions; keep the
 * navigation menu, service names, product names and technical terms
 * (Facebook Ads, Landing Page, PDF, OCR…) in English. Legal pages stay English.
 */
export type Lang = "en" | "km";

export const LANG_STORAGE_KEY = "adsolution-lang";
export const LANG_EVENT = "adsolution:langchange";

/** Runs in <head> before paint. Stored choice wins; otherwise a Khmer browser gets Khmer. */
export const langInitScript = `(function(){try{var d=document.documentElement,l=null;try{l=localStorage.getItem("${LANG_STORAGE_KEY}")}catch(e){}if(l!=="en"&&l!=="km"){var n=(navigator.languages||[navigator.language||""]).join(",").toLowerCase();l=/(^|,)km/.test(n)?"km":"en"}d.setAttribute("data-lang",l);d.lang=l}catch(e){}})();`;

export function applyLang(lang: Lang) {
  const d = document.documentElement;
  d.setAttribute("data-lang", lang);
  d.lang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    /* storage unavailable — choice lasts for this page view */
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}

export function currentLang(): Lang {
  return document.documentElement.getAttribute("data-lang") === "km" ? "km" : "en";
}
