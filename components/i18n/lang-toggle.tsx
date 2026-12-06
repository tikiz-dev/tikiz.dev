"use client";

import { setLang, type Lang } from "./lang";
import { useLang } from "./use-lang";

const OPTIONS: { value: Lang; label: string; name: string }[] = [
  { value: "de", label: "DE", name: "Deutsch" },
  { value: "en", label: "EN", name: "English" },
];

/** Schlichte Textlinks „DE | EN“, die aktive Sprache hervorgehoben. */
export function LangToggle() {
  const lang = useLang();
  return (
    <div role="group" aria-label="Sprache · Language" className="flex shrink-0 items-center text-[13px] sm:text-sm">
      {OPTIONS.map((o, i) => (
        <span key={o.value} className="flex items-center">
          {i > 0 && (
            <span aria-hidden className="px-0.5 text-[color:var(--color-text-subtle)]">
              |
            </span>
          )}
          <button
            type="button"
            lang={o.value}
            aria-label={o.name}
            aria-pressed={lang === o.value}
            onClick={() => setLang(o.value)}
            className={
              lang === o.value
                ? "px-1 py-1.5 font-semibold text-[color:var(--color-text)]"
                : "px-1 py-1.5 text-[color:var(--color-text-subtle)] transition-colors hover:text-[color:var(--color-text)]"
            }
          >
            {o.label}
          </button>
        </span>
      ))}
    </div>
  );
}
