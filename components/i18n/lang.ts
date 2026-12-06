export type Lang = "en" | "de";

export const LANG_STORAGE_KEY = "tikiz-lang";
export const LANG_EVENT = "tikiz-lang-change";

/**
 * Läuft vor dem ersten Zeichnen im <head>: gespeicherte Wahl, sonst die erste Browsersprache
 * (de… = Deutsch, alles andere Englisch). Keine Ortung über die IP-Adresse.
 */
export const LANG_BOOT_SCRIPT = `(function(){var d=document.documentElement,l="en";try{var s=localStorage.getItem("${LANG_STORAGE_KEY}");if(s==="de"||s==="en"){l=s}else{var n=(navigator.languages&&navigator.languages[0])||navigator.language||"";if(n.toLowerCase().indexOf("de")===0)l="de"}}catch(e){}d.setAttribute("data-lang",l);d.lang=l})();`;

export function currentLang(): Lang {
  if (typeof document === "undefined") return "en";
  return document.documentElement.getAttribute("data-lang") === "de" ? "de" : "en";
}

export function setLang(lang: Lang): void {
  const root = document.documentElement;
  root.setAttribute("data-lang", lang);
  root.lang = lang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Privater Modus: Wahl gilt dann nur bis zum Neuladen.
  }
  window.dispatchEvent(new Event(LANG_EVENT));
}
