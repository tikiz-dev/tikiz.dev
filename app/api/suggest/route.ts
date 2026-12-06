import { randomCode, testCode } from "@/lib/reports/code";
import { SUGGESTION_LABEL, countReportsToday, githubConfig, storeOnBranch } from "@/lib/reports/github";
import {
  MAX_SUGGESTION_BYTES,
  SUGGESTION_DAILY_LIMIT,
  buildSuggestionFile,
  buildSuggestionIssue,
  suggestionSchema,
} from "@/lib/suggest/suggestion";

/**
 * Spielvorschläge aus dem Formular auf der Startseite.
 * POST /api/suggest  Body: JSON {game, steamUrl?, wish?, nexusName?, lang?}, höchstens 8 KB.
 * POST /api/suggest?test=1 prüft nur und speichert nichts (Code beginnt mit T).
 * Antwort 200 {"code"} oder 400/413/429/503 {"error"}.
 */

function json(status: number, body: Record<string, unknown>): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

async function readJson(req: Request): Promise<{ ok: true; data: unknown } | { ok: false; status: number }> {
  const declared = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_SUGGESTION_BYTES) return { ok: false, status: 413 };
  const text = await req.text();
  if (new TextEncoder().encode(text).length > MAX_SUGGESTION_BYTES) return { ok: false, status: 413 };
  try {
    return { ok: true, data: JSON.parse(text) };
  } catch {
    return { ok: false, status: 400 };
  }
}

export async function POST(req: Request): Promise<Response> {
  if (!(req.headers.get("content-type") ?? "").toLowerCase().startsWith("application/json")) {
    return json(400, { error: "content-type must be application/json" });
  }
  const body = await readJson(req);
  if (!body.ok) return json(body.status, { error: body.status === 413 ? "too large" : "invalid json" });

  const parsed = suggestionSchema.safeParse(body.data);
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "body");
    return json(400, { error: `invalid ${field}`, field });
  }
  const suggestion = parsed.data;

  // Bot hat das unsichtbare Feld ausgefüllt: so tun, als hätte es geklappt.
  if (suggestion.website) return json(200, { code: randomCode() });

  if (new URL(req.url).searchParams.get("test") === "1") {
    return json(200, { code: testCode(), test: true });
  }

  const cfg = githubConfig();
  if (!cfg) return json(503, { error: "service unavailable" });

  try {
    const today = await countReportsToday(cfg, new Date(), `label:${SUGGESTION_LABEL}`);
    if (today >= SUGGESTION_DAILY_LIMIT) {
      return json(429, { error: "daily limit reached, try again tomorrow" });
    }
    const receivedAt = new Date();
    const code = await storeOnBranch(cfg, (c) => ({
      prefix: "suggestion",
      fileName: "suggestion.txt",
      content: buildSuggestionFile(c, suggestion, receivedAt),
      commitMessage: `Spielvorschlag ${c}`,
      issue: {
        title: `${c} Spielvorschlag`,
        body: buildSuggestionIssue(cfg.repo, c, receivedAt),
        labels: [SUGGESTION_LABEL],
      },
    }));
    return json(200, { code });
  } catch {
    return json(503, { error: "service unavailable" });
  }
}
