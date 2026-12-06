import type { ReactNode } from "react";
import { Container } from "@/components/ui/container";

/** Schlichte Hülle für Textseiten: Titel, Stand, Inhalt. Ohne Animation, ohne JavaScript lesbar. */
export function LegalShell({
  title,
  updated,
  children,
}: {
  title: ReactNode;
  /** Zeile unter dem Titel, zum Beispiel „Stand: Dezember 2026“. */
  updated: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="pt-28 pb-16 sm:pt-32">
      <Container>
        <div className="mx-auto max-w-[68ch]">
          <h1 className="text-3xl font-semibold tracking-tight text-[color:var(--color-text)] sm:text-4xl">
            {title}
          </h1>
          <p className="mt-2 text-sm text-[color:var(--color-text-subtle)]">{updated}</p>
          <article className="prose-tx mt-10">{children}</article>
        </div>
      </Container>
    </section>
  );
}
