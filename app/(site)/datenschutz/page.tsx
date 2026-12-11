import type { Metadata } from "next";
import { LegalShell } from "@/components/legal/legal-shell";
import { OPERATOR, SITE } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Datenschutzerklärung",
  description: `Datenschutzerklärung für ${SITE.url} nach der DSGVO.`,
  alternates: { canonical: "/datenschutz" },
  robots: { index: true, follow: true },
};

function ContactLine() {
  if (!OPERATOR.email) return null;
  return (
    <>
      <br />
      E-Mail: <a href={`mailto:${OPERATOR.email}`}>{OPERATOR.email}</a>
    </>
  );
}

export default function DatenschutzPage() {
  return (
    <LegalShell title="Datenschutzerklärung" updated="Stand: Dezember 2026">
      <h2>1. Verantwortlicher</h2>
      <p>
        Verantwortlich für die Datenverarbeitung auf dieser Website im Sinne der DSGVO ist:
      </p>
      <p>
        {OPERATOR.name}
        <br />
        {OPERATOR.street}
        <br />
        {OPERATOR.zip} {OPERATOR.city}
        <ContactLine />
      </p>
      <p>
        Ich betreibe diese Website als Privatperson. Sie gehört zu keinem Unternehmen.
      </p>

      <h2>2. Allgemeines</h2>
      <p>
        Ich verarbeite personenbezogene Daten nur, soweit es für den Betrieb der Website und ihrer
        Funktionen nötig ist. Die Rechtsgrundlage steht bei jedem Abschnitt. Ich setze keine
        Werbung, kein Tracking und keine Analysewerkzeuge ein.
      </p>

      <h2>3. Hosting</h2>
      <p>
        Die Website wird bei der Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA,
        gehostet. Vercel verarbeitet beim Aufruf der Seite technische Daten, insbesondere die
        IP-Adresse, um die Inhalte auszuliefern. Vercel handelt dabei als Auftragsverarbeiter nach
        Art. 28 DSGVO auf Grundlage seines Auftragsverarbeitungsvertrags. Für die Übermittlung in die
        USA gelten die EU-Standardvertragsklauseln. Mehr dazu in der{" "}
        <a href="https://vercel.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
          Datenschutzerklärung von Vercel
        </a>
        . Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Mein berechtigtes Interesse ist eine
        sichere und zuverlässige Auslieferung der Website.
      </p>

      <h2>4. Server-Logfiles</h2>
      <p>Beim Aufruf der Website erfasst der Hoster automatisch folgende Angaben:</p>
      <ul>
        <li>Browsertyp und -version</li>
        <li>verwendetes Betriebssystem</li>
        <li>Referrer-URL</li>
        <li>Uhrzeit der Anfrage</li>
        <li>IP-Adresse</li>
      </ul>
      <p>
        Diese Daten werden nicht mit anderen Daten zusammengeführt. Rechtsgrundlage ist Art. 6 Abs. 1
        lit. f DSGVO, mein berechtigtes Interesse ist die Sicherheit und Fehlersuche. Die Logs werden
        nach spätestens 30 Tagen gelöscht.
      </p>

      <h2>5. Bilder der Spiele und Mods</h2>
      <p>
        Die Bilder der Spiele und Mods liegen in einem öffentlichen Repository bei GitHub, Inc.
        (USA). Die Website holt sie über Vercel ab und liefert sie selbst aus. Ihr Browser verbindet
        sich dafür nicht mit GitHub.
      </p>

      <h2>6. Spielvorschläge</h2>
      <p>
        Über das Formular „Spiel vorschlagen“ auf der Startseite können Besucher ein Spiel für neue
        Mods vorschlagen.
      </p>
      <p>
        <strong>Verarbeitete Daten:</strong> der Name des Spiels, freiwillig ein Steam-Link, ein
        Wunsch an die Mod und ein Nexus-Name, dazu die Sprache der Seite und der Zeitpunkt. Die
        IP-Adresse wird dafür nicht verwendet.
      </p>
      <p>
        <strong>Zweck und Rechtsgrundlage:</strong> Auswahl künftiger Mods, Art. 6 Abs. 1 lit. f
        DSGVO. Mein berechtigtes Interesse ist, Mods für die Spiele zu bauen, die sich Spieler
        wünschen.
      </p>
      <p>
        <strong>Speicherort:</strong> dasselbe private Repository bei GitHub, Inc. (USA) wie die
        Fehlerberichte (Abschnitt 7).
      </p>
      <p>
        <strong>Speicherdauer:</strong> Jeder Vorschlag wird nach 90 Tagen automatisch gelöscht, auf
        Wunsch früher. Dazu genügt der Code, den der Besucher nach dem Senden erhält.
      </p>

      <h2>7. Fehlerberichte aus den Tikiz-Mods</h2>
      <p>
        Spieler der Tikiz-Mods können im Spiel einen Fehlerbericht oder Vorschlag an{" "}
        <code>tikiz.dev/api/report</code> senden. Das geschieht nur nach einem Klick des Spielers.
        Erläuterung für Spieler: <a href="/berichte">tikiz.dev/berichte</a>.
      </p>
      <p>
        <strong>Verarbeitete Daten:</strong> die Angaben aus dem Meldeformular (betroffene Mods,
        Fehler oder Vorschlag, Titel, Beschreibung, freiwillig ein Name), Versionen von Mod, Spiel,
        Unity und BepInEx, Spielsprache, Betriebssystem, Bildschirmauflösung, Liste der geladenen
        Mods, Einstellungen der Tikiz-Mods, bei manchen Mods der Spielzustand, der das Problem
        ausgelöst hat, und die letzten 3.000 Zeilen der BepInEx-Logdatei. Windows-Benutzername,
        Rechnername und Pfad des Benutzerordners ersetzt die Mod vor dem Senden durch einen
        Platzhalter. Die Logdatei kann trotzdem weitere Angaben enthalten, etwa Ordnernamen.
      </p>
      <p>
        <strong>Zweck und Rechtsgrundlage:</strong> Fehler in den Mods finden und beheben, auf Wunsch
        des Spielers. Art. 6 Abs. 1 lit. f DSGVO, mein berechtigtes Interesse ist funktionierende
        Software.
      </p>
      <p>
        <strong>Speicherort und Empfänger:</strong> Die Berichte liegen in einem privaten, nicht
        öffentlich abrufbaren Repository bei GitHub, Inc. (USA). Zur Auswertung nutze ich den
        KI-Assistenten Claude der Anthropic PBC (USA). Die IP-Adresse des Spielers wird für die
        Berichte nicht verwendet.
      </p>
      <p>
        <strong>Speicherdauer:</strong> Jeder Bericht wird nach 90 Tagen automatisch gelöscht, auf
        Wunsch früher. Dazu genügt der Code, den der Spieler nach dem Senden erhält.
      </p>

      <h2 id="kontaktformular">8. Kontaktformular</h2>
      <p>
        Über das Formular „Kontakt“ auf der Startseite können Sie mir eine Nachricht schreiben.
      </p>
      <p>
        <strong>Verarbeitete Daten:</strong> Ihre E-Mail-Adresse und Ihre Nachricht, freiwillig ein
        Name und ein Thema aus einer festen Auswahl, dazu die Sprache der Seite und der Zeitpunkt. Die
        IP-Adresse wird dafür nicht verwendet.
      </p>
      <p>
        <strong>Zweck und Rechtsgrundlage:</strong> Ihre Nachricht lesen und beantworten. Art. 6 Abs.
        1 lit. f DSGVO, mein berechtigtes Interesse ist, Anfragen zu beantworten. Geht es um einen
        Vertrag mit Ihnen, ist Art. 6 Abs. 1 lit. b DSGVO die Rechtsgrundlage.
      </p>
      <p>
        <strong>Speicherort und Empfänger:</strong> dasselbe private Repository bei GitHub, Inc.
        (USA) wie die Fehlerberichte (Abschnitt 7). GitHub benachrichtigt mich über neue Nachrichten.
        Die Benachrichtigung enthält nur einen Code und das Thema, nicht Ihre Angaben. Zum Lesen und
        Ordnen nutze ich den KI-Assistenten Claude der Anthropic PBC (USA).
      </p>
      <p>
        <strong>Speicherdauer:</strong> Jede Nachricht wird nach 90 Tagen automatisch gelöscht, auf
        Wunsch früher.{OPERATOR.email ? " Antworte ich Ihnen per E-Mail, gilt für diesen Schriftwechsel Abschnitt 9." : ""}
      </p>

      {OPERATOR.email && (
        <>
          <h2>9. Kontakt per E-Mail</h2>
          <p>
            Schreiben Sie mir eine E-Mail, speichere ich die Angaben, um die Anfrage zu beantworten.
            Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO. Die E-Mail lösche ich, sobald die Anfrage
            erledigt ist.
          </p>
        </>
      )}

      <h2>{OPERATOR.email ? "10" : "9"}. Cookies und lokale Speicherung</h2>
      <p>
        Die Website setzt keine Cookies. Die gewählte Sprache speichert Ihr Browser lokal
        (localStorage). Diese Angabe verlässt Ihr Gerät nicht. Eine Einwilligung ist dafür nicht
        nötig, weil die Speicherung nur die von Ihnen gewählte Einstellung festhält.
      </p>

      <h2>{OPERATOR.email ? "11" : "10"}. Schriftarten</h2>
      <p>
        Die Schriftarten liegen auf dem Server dieser Website. Es gibt keine Verbindung zu externen
        Schriftarten-Anbietern wie Google Fonts.
      </p>

      <h2>{OPERATOR.email ? "12" : "11"}. Ihre Rechte</h2>
      <p>Sie haben mir gegenüber folgende Rechte zu Ihren personenbezogenen Daten:</p>
      <ul>
        <li>Auskunft (Art. 15 DSGVO)</li>
        <li>Berichtigung (Art. 16 DSGVO)</li>
        <li>Löschung (Art. 17 DSGVO)</li>
        <li>Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
      </ul>
      <p>
        Für eine Anfrage genügt eine formlose Nachricht an die Anschrift oben
        {OPERATOR.email ? " oder per E-Mail" : ""}. Für Fehlerberichte und Spielvorschläge reicht
        auch ein Kommentar mit dem Code auf Nexus Mods.
      </p>

      <h3>Widerspruchsrecht nach Art. 21 DSGVO</h3>
      <p>
        <strong>
          Soweit ich Daten auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO verarbeite, können Sie dieser
          Verarbeitung jederzeit widersprechen, wenn sich das aus Ihrer besonderen Situation ergibt.
          Dann verarbeite ich diese Daten nicht mehr, es sei denn, es gibt zwingende schutzwürdige
          Gründe, die Ihre Interessen überwiegen, oder die Verarbeitung dient der Geltendmachung,
          Ausübung oder Verteidigung von Rechtsansprüchen. Für den Widerspruch genügt eine formlose
          Nachricht an die oben genannte Anschrift{OPERATOR.email ? " oder E-Mail-Adresse" : ""}.
        </strong>
      </p>

      <h2>{OPERATOR.email ? "13" : "12"}. Beschwerde bei der Aufsichtsbehörde</h2>
      <p>
        Sie können sich bei einer Datenschutz-Aufsichtsbehörde beschweren. Zuständig ist die
        Landesbeauftragte für den Datenschutz Niedersachsen, Prinzenstraße 5, 30159 Hannover.
      </p>

      <h2>{OPERATOR.email ? "14" : "13"}. Änderungen</h2>
      <p>
        Diese Datenschutzerklärung hat den Stand Dezember 2026. Ändert sich die Website oder die
        Rechtslage, passe ich sie an.
      </p>
    </LegalShell>
  );
}
