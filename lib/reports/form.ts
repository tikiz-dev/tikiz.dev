/**
 * Kopfzeilen aus dem Meldeformular der Mods (ab den Versionen mit Typ, Titel und Beschreibung):
 *
 *   Type: Bug            (oder: Type: Suggestion)
 *   User: <freiwilliger Name oder "(none)">
 *   Title: <eine Zeile>
 *   Description:
 *   <Freitext oder "(none)">
 *
 * Name, Titel und Beschreibung schreibt der Spieler selbst. Sie bleiben deshalb nur im Bericht auf dem
 * Zweig (wird nach 90 Tagen gelöscht) und kommen nie ins Issue (bleibt bestehen).
 * Ältere Mod-Versionen schicken den Bericht ohne diese Zeilen. Dann gilt er als Fehlerbericht.
 */

export type ReportKind = "bug" | "suggestion";

export function parseReportKind(text: string): ReportKind {
  const firstLine = text.replace(/^\uFEFF/, "").split(/\r?\n/, 1)[0] ?? "";
  const match = /^Type:\s*(Bug|Suggestion)\s*$/i.exec(firstLine);
  return match?.[1].toLowerCase() === "suggestion" ? "suggestion" : "bug";
}
