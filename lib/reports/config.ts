/**
 * Einstellungen der Empfangsstelle für Fehlerberichte (POST /api/report).
 * Stand 04.12.2026.
 */

/** Höchstgröße eines Berichts in Bytes (nach dem Entpacken). */
export const MAX_REPORT_BYTES = 1024 * 1024;

/** Kürzester sinnvoller Bericht in Zeichen. */
export const MIN_REPORT_CHARS = 10;

/** Berichte je Absender-IP innerhalb des Zeitfensters. */
export const IP_LIMIT = 5;
export const IP_WINDOW_SECONDS = 60 * 60;

/** Berichte insgesamt je Kalendertag (UTC). */
export const DAILY_LIMIT = 200;

/** Zeichenvorrat der Codes: ohne 0, O, 1, I, L. */
export const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
export const CODE_LENGTH = 5;

/** Spielkennung, die nichts ablegt (für Tests der Mods). */
export const TEST_GAME = "test";

/** Wartezeit je Anfrage an GitHub. Die Mod gibt nach 10 Sekunden auf. */
export const GITHUB_TIMEOUT_MS = 6000;

export const DEFAULT_REPORTS_REPO = "tikiz-dev/tikiz-reports";
