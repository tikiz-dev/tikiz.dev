/**
 * Kopfzeilen aus dem Meldeformular der Mods (ab den Versionen mit Typ, Titel und Beschreibung):
 *
 *   Type: Bug            (oder: Type: Suggestion)
 *   Mods: <eine oder mehrere Mods, mit Komma getrennt>
 *   User: <freiwilliger Name oder "(none)">
 *   Title: <eine Zeile>
 *   Description:
 *   <Freitext oder "(none)">
 *
 * Name, Titel und Beschreibung schreibt der Spieler selbst. Sie bleiben deshalb nur im Bericht auf dem
 * Zweig (wird nach 90 Tagen gelöscht) und kommen nie ins Issue (bleibt bestehen). Ins Issue gehen nur
 * Art und Mod-Namen, und die Mod-Namen nur, wenn sie wie Mod-Namen aussehen.
 * Ältere Mod-Versionen schicken den Bericht ohne diese Zeilen. Dann gilt er als Fehlerbericht.
 */

export type ReportKind = "bug" | "suggestion";

export function parseReportKind(text: string): ReportKind {
  const firstLine = text.replace(/^\uFEFF/, "").split(/\r?\n/, 1)[0] ?? "";
  const match = /^Type:\s*(Bug|Suggestion)\s*$/i.exec(firstLine);
  return match?.[1].toLowerCase() === "suggestion" ? "suggestion" : "bug";
}

const HEADER_LINES = 6;
const MODS_PATTERN = /^[A-Za-z0-9 ._+-]{1,64}(, ?[A-Za-z0-9 ._+-]{1,64}){0,19}$/;

/** Die Mod-Namen aus der Zeile "Mods:", oder null, wenn sie fehlt oder ungewöhnlich aussieht. */
export function parseReportMods(text: string): string | null {
  const head = text.replace(/^\uFEFF/, "").split(/\r?\n/, HEADER_LINES);
  for (const line of head) {
    if (/^Description:/i.test(line)) return null;
    const match = /^Mods:\s*(.+?)\s*$/i.exec(line);
    if (match) return MODS_PATTERN.test(match[1]) ? match[1] : null;
  }
  return null;
}
