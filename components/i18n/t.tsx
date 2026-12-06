import type { ReactNode } from "react";

/**
 * Zweisprachiger Text ohne Client-JavaScript. Beide Fassungen stehen im HTML.
 * Welche sichtbar ist, entscheidet `html[data-lang]` (gesetzt vom Skript in app/layout.tsx, CSS in globals.css).
 */
export function T({ en, de }: { en: ReactNode; de: ReactNode }) {
  return (
    <>
      <span data-l="en" lang="en">
        {en}
      </span>
      <span data-l="de" lang="de">
        {de}
      </span>
    </>
  );
}

/** Ein ganzer Block nur für eine Sprache. */
export function L({
  lang,
  children,
  className,
}: {
  lang: "en" | "de";
  children: ReactNode;
  className?: string;
}) {
  return (
    <div data-l={lang} lang={lang} className={className}>
      {children}
    </div>
  );
}
