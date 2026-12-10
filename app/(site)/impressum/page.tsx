import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/legal-shell";
import { OPERATOR, SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Anbieterkennzeichnung nach § 18 Abs. 1 MStV für ${SITE.url}.`,
  alternates: { canonical: "/impressum" },
  robots: { index: true, follow: true },
};

export default function ImpressumPage() {
  return (
    <LegalShell title="Impressum" updated="Stand: Dezember 2026">
      <h2>Angaben nach § 18 Abs. 1 MStV</h2>
      <p>
        {OPERATOR.name}
        <br />
        {OPERATOR.street}
        <br />
        {OPERATOR.zip} {OPERATOR.city}
        <br />
        {OPERATOR.country}
      </p>

      {OPERATOR.email && (
        <>
          <h2>Kontakt</h2>
          <p>
            E-Mail: <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>
          </p>
        </>
      )}

      <p>Private Seite ohne Gewinnabsicht. Keine Verbindung zu einem Unternehmen.</p>

      <h2>Haftung für Inhalte</h2>
      <p>
        Für eigene Inhalte auf diesen Seiten bin ich nach den allgemeinen Gesetzen verantwortlich.
        Sobald ich von einer Rechtsverletzung erfahre, entferne ich den betreffenden Inhalt.
      </p>

      <h2>Haftung für Links</h2>
      <p>
        Diese Seite verlinkt auf Seiten Dritter, etwa Nexus Mods, Steam und GitHub. Auf deren
        Inhalte habe ich keinen Einfluss, verantwortlich ist der jeweilige Anbieter. Beim Setzen der
        Links waren keine Rechtsverstöße erkennbar. Erfahre ich von einem, entferne ich den Link.
      </p>

      <h2>Urheberrecht</h2>
      <p>
        Die Texte und Bilder auf dieser Seite stammen von mir, soweit nichts anderes angegeben ist.
        Die Titelbilder der Spiele stammen von Steam und gehören den jeweiligen Rechteinhabern.
        Namen und Marken der Spiele gehören ihren Herstellern.
      </p>
    </LegalShell>
  );
}
