import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/legal/legal-shell";

export const metadata: Metadata = {
  title: "Bug reports · Fehlerberichte",
  description:
    "What the Tikiz mods send when you click “Report a problem”, who reads it and when it is deleted.",
  alternates: { canonical: "/berichte" },
  robots: { index: true, follow: true },
};

const NEXUS_PROFILE = "https://www.nexusmods.com/profile/MematiX";

export default function BerichtePage() {
  return (
    <LegalShell
      eyebrow="Tikiz Mods"
      title="Bug reports · Fehlerberichte"
      lastUpdated="December 2026 · Dezember 2026"
    >
      <p>
        <a href="#english">English</a> · <a href="#deutsch">Deutsch</a>
      </p>

      <section id="english" lang="en">
        <h2>Bug reports from the Tikiz mods</h2>
        <p>
          When you click <strong>“Report a problem”</strong> in a Tikiz mod, the mod sends a bug
          report to us. It only does this after your click. It never sends anything on its own.
        </p>

        <h3>What is sent</h3>
        <ul>
          <li>
            What you write in the form: bug or suggestion, a title and, if you like, a name (for
            example your Nexus name) and a description.
          </li>
          <li>The version of the mod and of the game, and your game language.</li>
          <li>Your operating system and screen resolution, and the versions of Unity and BepInEx.</li>
          <li>The list of loaded mods.</li>
          <li>The settings of the Tikiz mods.</li>
          <li>
            For some mods also the in-game state that caused the problem, for example the parts of a
            PC on the workbench.
          </li>
          <li>The last 3,000 lines of the BepInEx log file.</li>
        </ul>
        <p>
          Before sending, the mod replaces your Windows user name, your computer name and the path
          of your user folder with <code>&lt;user&gt;</code>. The log can still contain other
          details, for example folder names or the names of other mods.
        </p>

        <h3>Why</h3>
        <p>
          So we can find and fix the problem. After sending, you get a short code, for example{" "}
          <code>A7K3Q</code>. Write this code in your comment on Nexus Mods. Then we know which
          report is yours.
        </p>

        <h3>Who reads it</h3>
        <p>
          Only the Tikiz developers. Reports are stored privately. Nobody else can open them, not
          even with the code. An AI assistant (Claude by Anthropic) helps us analyse the reports.
        </p>

        <h3>How long</h3>
        <p>Every report is deleted automatically after 90 days.</p>

        <h3>Protection against abuse</h3>
        <p>
          To limit the number of reports (5 per hour), we use your IP address in scrambled form for
          one hour. It is not stored with your report.
        </p>

        <h3>Delete your report earlier</h3>
        <p>
          Send us your code, in a comment on Nexus Mods or as a message to{" "}
          <a href={NEXUS_PROFILE} target="_blank" rel="noopener noreferrer">
            MematiX on Nexus
          </a>
          . We delete the report.
        </p>

        <p>
          More: <Link href="/datenschutz">Privacy policy</Link> (German) ·{" "}
          <Link href="/impressum">Imprint</Link>
        </p>
      </section>

      <hr />

      <section id="deutsch" lang="de">
        <h2>Fehlerberichte aus den Tikiz-Mods</h2>
        <p>
          Wenn du in einer Tikiz-Mod auf <strong>„Problem melden“</strong> klickst, schickt die Mod
          einen Fehlerbericht an uns. Das passiert nur nach deinem Klick, nie von selbst.
        </p>

        <h3>Was gesendet wird</h3>
        <ul>
          <li>
            Was du ins Formular schreibst: Fehler oder Vorschlag, einen Titel und auf Wunsch einen
            Namen (zum Beispiel deinen Nexus-Namen) und eine Beschreibung.
          </li>
          <li>Die Version der Mod und des Spiels sowie deine Spielsprache.</li>
          <li>Dein Betriebssystem und deine Bildschirmauflösung sowie die Versionen von Unity und BepInEx.</li>
          <li>Die Liste der geladenen Mods.</li>
          <li>Die Einstellungen der Tikiz-Mods.</li>
          <li>
            Bei manchen Mods auch der Spielzustand, der das Problem ausgelöst hat, zum Beispiel die
            Teile eines PCs auf der Werkbank.
          </li>
          <li>Die letzten 3.000 Zeilen der BepInEx-Logdatei.</li>
        </ul>
        <p>
          Vor dem Senden ersetzt die Mod deinen Windows-Benutzernamen, den Rechnernamen und den Pfad
          deines Benutzerordners durch <code>&lt;user&gt;</code>. Im Log können trotzdem andere
          Angaben stehen, zum Beispiel Ordnernamen oder die Namen anderer Mods.
        </p>

        <h3>Wozu</h3>
        <p>
          Damit wir das Problem finden und beheben können. Nach dem Senden bekommst du einen kurzen
          Code, zum Beispiel <code>A7K3Q</code>. Schreib diesen Code in deinen Kommentar auf Nexus
          Mods. Dann wissen wir, welcher Bericht deiner ist.
        </p>

        <h3>Wer ihn liest</h3>
        <p>
          Nur die Tikiz-Entwickler. Die Berichte liegen privat. Niemand sonst kann sie öffnen, auch
          nicht mit dem Code. Ein KI-Assistent (Claude von Anthropic) hilft uns bei der Auswertung.
        </p>

        <h3>Wie lange</h3>
        <p>Jeder Bericht wird nach 90 Tagen automatisch gelöscht.</p>

        <h3>Schutz vor Missbrauch</h3>
        <p>
          Damit nicht zu viele Berichte kommen (5 pro Stunde), nutzen wir deine IP-Adresse eine
          Stunde lang in unkenntlich gemachter Form. Sie wird nicht mit deinem Bericht gespeichert.
        </p>

        <h3>Bericht früher löschen</h3>
        <p>
          Schick uns deinen Code, als Kommentar auf Nexus Mods oder als Nachricht an{" "}
          <a href={NEXUS_PROFILE} target="_blank" rel="noopener noreferrer">
            MematiX auf Nexus
          </a>
          . Wir löschen den Bericht.
        </p>

        <p>
          Mehr: <Link href="/datenschutz">Datenschutzerklärung</Link> ·{" "}
          <Link href="/impressum">Impressum</Link>
        </p>
      </section>
    </LegalShell>
  );
}
