import type { Metadata } from "next";
import Link from "next/link";
import { LegalShell } from "@/components/legal/legal-shell";
import { L, T } from "@/components/i18n/t";
import { NEXUS_PROFILE } from "@/lib/nexus";

export const metadata: Metadata = {
  title: "Bug reports",
  description:
    "What the Tikiz mods send when you click “Report a problem”, who reads it and when it is deleted.",
  alternates: { canonical: "/berichte" },
  robots: { index: true, follow: true },
};

function NexusLink({ children }: { children: React.ReactNode }) {
  return (
    <a href={NEXUS_PROFILE} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export default function BerichtePage() {
  return (
    <LegalShell
      title={<T en="Bug reports" de="Fehlerberichte" />}
      updated={<T en="Last updated: December 2026" de="Stand: Dezember 2026" />}
    >
      <L lang="en">
        <p>
          When you click <strong>“Report a problem”</strong> in a Tikiz mod, the mod sends me a bug
          report. It only does this after your click. It never sends anything on its own.
        </p>

        <h2>How to report</h2>
        <ol>
          <li>
            In the PC Store Together mods, open <strong>Settings › Tikiz-Mods › Report a problem</strong>.
          </li>
          <li>Tick the mods that are affected and click “Next”.</li>
          <li>
            Choose bug or suggestion, write a title and a description and click “Send”. A name, for
            example your Nexus name, is optional.
          </li>
          <li>
            You see a short code. Mention it if you comment on Nexus, then I know which report is
            yours.
          </li>
        </ol>
        <p>
          TCG Card Shop Simulator and Schedule I have no report button yet. Please leave a comment on
          the mod&apos;s Nexus page.
        </p>

        <h2>What is sent</h2>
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

        <h2>Why</h2>
        <p>
          So I can find and fix the problem. After sending, you get a short code, for example{" "}
          <code>A7K3Q</code>. Write this code in your comment on Nexus Mods. Then I know which
          report is yours.
        </p>

        <h2>Who reads it</h2>
        <p>
          Only me. Reports are stored privately. Nobody else can open them, not even with the code.
          An AI assistant (Claude by Anthropic) helps me analyse the reports.
        </p>

        <h2>How long</h2>
        <p>
          Every report is deleted automatically after 90 days. There is no limit per player, and
          your IP address is not used. Only the total number of reports per day is capped.
        </p>

        <h2>Delete your report earlier</h2>
        <p>
          Send me your code, in a comment on Nexus Mods or as a message to{" "}
          <NexusLink>MematiX on Nexus</NexusLink>. I delete the report.
        </p>

        <h2 id="vorschlaege">Game suggestions</h2>
        <p>
          The form “Suggest a game” on the start page sends me the name of the game and, if you
          fill them in, a Steam link, what the mod should do and your Nexus name. It is stored in
          the same private place as the bug reports and deleted after 90 days. Your IP address is
          not used. To delete it earlier, send me the code you got after sending.
        </p>

        <p>
          More: <Link href="/datenschutz">Privacy policy</Link> (German) ·{" "}
          <Link href="/impressum">Imprint</Link>
        </p>
      </L>

      <L lang="de">
        <p>
          Wenn du in einer Tikiz-Mod auf <strong>„Problem melden“</strong> klickst, schickt die Mod
          mir einen Fehlerbericht. Das passiert nur nach deinem Klick, nie von selbst.
        </p>

        <h2>So meldest du</h2>
        <ol>
          <li>
            Öffne in den PC-Store-Together-Mods <strong>Settings › Tikiz-Mods › Report a problem</strong>.
          </li>
          <li>Hak die betroffenen Mods an und klick auf „Next“.</li>
          <li>
            Wähl Fehler oder Vorschlag, schreib Titel und Beschreibung und klick auf „Send“. Einen
            Namen, zum Beispiel deinen Nexus-Namen, gibst du nur an, wenn du willst.
          </li>
          <li>
            Du siehst einen kurzen Code. Nenn ihn, wenn du auf Nexus kommentierst, dann weiß ich,
            welcher Bericht deiner ist.
          </li>
        </ol>
        <p>
          TCG Card Shop Simulator und Schedule I haben noch keinen Meldeknopf. Schreib dort bitte
          einen Kommentar auf die Nexus-Seite der Mod.
        </p>

        <h2>Was gesendet wird</h2>
        <ul>
          <li>
            Was du ins Formular schreibst: Fehler oder Vorschlag, einen Titel und auf Wunsch einen
            Namen (zum Beispiel deinen Nexus-Namen) und eine Beschreibung.
          </li>
          <li>Die Version der Mod und des Spiels sowie deine Spielsprache.</li>
          <li>
            Dein Betriebssystem und deine Bildschirmauflösung sowie die Versionen von Unity und
            BepInEx.
          </li>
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

        <h2>Wozu</h2>
        <p>
          Damit ich das Problem finden und beheben kann. Nach dem Senden bekommst du einen kurzen
          Code, zum Beispiel <code>A7K3Q</code>. Schreib diesen Code in deinen Kommentar auf Nexus
          Mods. Dann weiß ich, welcher Bericht deiner ist.
        </p>

        <h2>Wer ihn liest</h2>
        <p>
          Nur ich. Die Berichte liegen privat. Niemand sonst kann sie öffnen, auch nicht mit dem
          Code. Ein KI-Assistent (Claude von Anthropic) hilft mir bei der Auswertung.
        </p>

        <h2>Wie lange</h2>
        <p>
          Jeder Bericht wird nach 90 Tagen automatisch gelöscht. Es gibt keine Grenze je Spieler,
          und deine IP-Adresse wird nicht verwendet. Begrenzt ist nur die Gesamtzahl der Berichte
          pro Tag.
        </p>

        <h2>Bericht früher löschen</h2>
        <p>
          Schick mir deinen Code, als Kommentar auf Nexus Mods oder als Nachricht an{" "}
          <NexusLink>MematiX auf Nexus</NexusLink>. Ich lösche den Bericht.
        </p>

        <h2 id="vorschlaege-de">Spielvorschläge</h2>
        <p>
          Das Formular „Spiel vorschlagen“ auf der Startseite schickt mir den Namen des Spiels und,
          wenn du sie ausfüllst, einen Steam-Link, deinen Wunsch an die Mod und deinen Nexus-Namen.
          Der Vorschlag liegt am selben privaten Ort wie die Fehlerberichte und wird nach 90 Tagen
          gelöscht. Deine IP-Adresse wird nicht verwendet. Willst du ihn früher löschen lassen,
          schick mir den Code, den du nach dem Senden bekommen hast.
        </p>

        <p>
          Mehr: <Link href="/datenschutz">Datenschutzerklärung</Link> ·{" "}
          <Link href="/impressum">Impressum</Link>
        </p>
      </L>
    </LegalShell>
  );
}
