import { z } from "zod";

/**
 * Spielvorschläge aus dem Formular auf der Startseite. Abgelegt wie die Fehlerberichte:
 * Zweig `suggestion/<CODE>` mit suggestion.txt (nach 90 Tagen gelöscht), dazu ein Issue nur mit dem Code.
 * Spielname, Wunsch und Nexus-Name schreibt der Besucher selbst, sie kommen deshalb nie ins Issue.
 */

export const MAX_SUGGESTION_BYTES = 8 * 1024;
export const SUGGESTION_DAILY_LIMIT = 50;

const optionalText = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .transform((v) => (v ? v : undefined));

export const suggestionSchema = z.object({
  game: z.string().trim().min(2).max(80),
  steamUrl: z
    .string()
    .trim()
    .max(200)
    .optional()
    .transform((v) => (v ? v : undefined))
    .refine((v) => !v || /^https:\/\/store\.steampowered\.com\/app\/\d{1,10}(\/[^\s]*)?$/.test(v), {
      message: "steamUrl",
    }),
  wish: optionalText(1000),
  nexusName: optionalText(40),
  lang: z.enum(["en", "de"]).default("en"),
  /** Unsichtbares Feld gegen Bots. Wer es ausfüllt, bekommt eine Scheinantwort. */
  website: z.string().max(200).optional(),
});

export type Suggestion = z.infer<typeof suggestionSchema>;

export function buildSuggestionFile(code: string, s: Suggestion, receivedAt: Date): string {
  return [
    `Code: ${code}`,
    `Received: ${receivedAt.toISOString()}`,
    `Language: ${s.lang}`,
    "----------------------------------------",
    `Game: ${s.game}`,
    `Steam: ${s.steamUrl ?? "(none)"}`,
    `Nexus name: ${s.nexusName ?? "(none)"}`,
    "What the mod should do:",
    s.wish ?? "(none)",
    "",
  ].join("\n");
}

export function buildSuggestionIssue(repo: string, code: string, receivedAt: Date): string {
  return [
    `| | |`,
    `|---|---|`,
    `| Code | \`${code}\` |`,
    `| Art | Spielvorschlag |`,
    `| Empfangen | ${receivedAt.toISOString()} |`,
    ``,
    `Vorschlag lesen: https://github.com/${repo}/blob/suggestion/${code}/suggestion.txt`,
    ``,
    `Der Zweig suggestion/${code} wird nach 90 Tagen automatisch gelöscht.`,
  ].join("\n");
}
