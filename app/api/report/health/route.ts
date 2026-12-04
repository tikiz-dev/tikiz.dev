import { githubConfig } from "@/lib/reports/github";
import { hasSharedCounter } from "@/lib/reports/limits";

/** Statusabfrage für die Tests der Mods. Gibt keine Geheimnisse preis, nur ob alles eingerichtet ist. */
export async function GET(): Promise<Response> {
  const storage = githubConfig() !== null;
  const counter = hasSharedCounter();
  return Response.json(
    { ok: storage, storage, counter },
    { headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" } },
  );
}
