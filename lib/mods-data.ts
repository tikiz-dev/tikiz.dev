import { z } from "zod";

/**
 * Die einzelnen Mods mit Bild. Gepflegt von den Mods selbst in tikiz-dev/tikiz-mods-site (mods.json, images/).
 * Fehlt die Datei oder ist sie ungültig, zeigt die Startseite die Spiele ohne einzelne Mods.
 */

const REPO_RAW = "https://raw.githubusercontent.com/tikiz-dev/tikiz-mods-site/main";
export const MODS_URL = `${REPO_RAW}/mods.json`;
const REVALIDATE_SECONDS = 3600;
const FETCH_TIMEOUT_MS = 5000;
const MAX_MODS = 300;

const modSchema = z.object({
  game: z.string().regex(/^[a-z0-9-]{2,40}$/),
  slug: z.string().regex(/^[a-z0-9-]{2,40}$/),
  name: z.string().trim().min(1).max(60),
  nexusUrl: z.string().regex(/^https:\/\/www\.nexusmods\.com\/[a-z0-9]+\/mods\/\d{1,7}$/),
  image: z
    .string()
    .regex(/^images\/[a-z0-9-]{2,40}\/[a-z0-9-]{2,40}\.webp$/)
    .optional(),
  summaryEn: z.string().trim().min(1).max(200),
  summaryDe: z.string().trim().min(1).max(200),
  version: z.string().trim().max(20).optional(),
});

export type ModEntry = z.infer<typeof modSchema> & { imageUrl: string | null };

/** Lässt ungültige Einträge, doppelte Slugs je Spiel und Bilder anderer Spiele weg. */
export function parseMods(data: unknown): ModEntry[] {
  const list = z.object({ mods: z.array(z.unknown()).max(MAX_MODS) }).safeParse(data);
  if (!list.success) return [];
  const seen = new Set<string>();
  const mods: ModEntry[] = [];
  for (const entry of list.data.mods) {
    const mod = modSchema.safeParse(entry);
    if (!mod.success) continue;
    const key = `${mod.data.game}/${mod.data.slug}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const image = mod.data.image;
    const ownImage = image?.startsWith(`images/${mod.data.game}/`) ? image : null;
    mods.push({ ...mod.data, imageUrl: ownImage ? `${REPO_RAW}/${ownImage}` : null });
  }
  return mods;
}

export async function getMods(): Promise<ModEntry[]> {
  try {
    const res = await fetch(MODS_URL, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    });
    if (!res.ok) return [];
    return parseMods(await res.json());
  } catch {
    return [];
  }
}

export function modsByGame(mods: ModEntry[]): Map<string, ModEntry[]> {
  const byGame = new Map<string, ModEntry[]>();
  for (const mod of mods) byGame.set(mod.game, [...(byGame.get(mod.game) ?? []), mod]);
  return byGame;
}
