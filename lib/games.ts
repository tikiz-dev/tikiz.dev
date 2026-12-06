import { z } from "zod";
import fallback from "./games-fallback.json";

/**
 * Die Spiele, für die es Tikiz-Mods gibt. Die Liste pflegen die Mods selbst im öffentlichen Repository
 * tikiz-dev/tikiz-mods-site (games.json). Die Startseite liest sie etwa stündlich neu ein.
 * Ist die Datei nicht erreichbar oder ungültig, gilt die eingebaute Ersatzliste games-fallback.json.
 */

const REPO_RAW = "https://raw.githubusercontent.com/tikiz-dev/tikiz-mods-site/main";
export const GAMES_URL = `${REPO_RAW}/games.json`;
export const GAMES_REVALIDATE_SECONDS = 3600;
const FETCH_TIMEOUT_MS = 5000;

const httpsUrl = (prefix: string) =>
  z.string().max(300).refine((u) => u.startsWith(prefix), `must start with ${prefix}`);

const gameSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]{2,40}$/),
  title: z.string().trim().min(1).max(60),
  nexusUrl: httpsUrl("https://www.nexusmods.com/"),
  steamUrl: httpsUrl("https://store.steampowered.com/").optional(),
  installUrl: httpsUrl("https://github.com/tikiz-dev/").optional(),
  modCount: z.number().int().min(1).max(999).optional(),
  requires: z.string().trim().max(60).optional(),
  summary: z.string().trim().max(200).optional(),
  summaryDe: z.string().trim().max(200).optional(),
  /** Steam-Titelbild des Spiels, images/<slug>/<datei>.webp, wird ganz gezeigt (nicht zugeschnitten). */
  image: z
    .string()
    .regex(/^images\/[a-z0-9-]{2,40}\/[a-z0-9-]{2,60}\.webp$/)
    .optional(),
});

export type Game = z.infer<typeof gameSchema>;

/** Lässt ungültige Einträge und doppelte Slugs weg, statt die ganze Liste zu verwerfen. */
export function parseGames(data: unknown): Game[] {
  const list = z.object({ games: z.array(z.unknown()).max(50) }).safeParse(data);
  if (!list.success) return [];
  const seen = new Set<string>();
  const games: Game[] = [];
  for (const entry of list.data.games) {
    const game = gameSchema.safeParse(entry);
    if (!game.success || seen.has(game.data.slug)) continue;
    seen.add(game.data.slug);
    games.push(game.data);
  }
  return games;
}

const FALLBACK_GAMES = parseGames(fallback);

export async function getGames(): Promise<Game[]> {
  try {
    const res = await fetch(GAMES_URL, {
      next: { revalidate: GAMES_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return FALLBACK_GAMES;
    const games = parseGames(await res.json());
    return games.length > 0 ? games : FALLBACK_GAMES;
  } catch {
    return FALLBACK_GAMES;
  }
}

/** Adresse des Spielbilds, nur aus dem eigenen Ordner des Spiels. */
export function gameImageUrl(game: Game): string | null {
  if (!game.image?.startsWith(`images/${game.slug}/`)) return null;
  return `${REPO_RAW}/${game.image}`;
}

export function totalMods(games: Game[]): number {
  return games.reduce((n, g) => n + (g.modCount ?? 0), 0);
}
