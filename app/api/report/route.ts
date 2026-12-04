import { DAILY_LIMIT, MAX_REPORT_BYTES } from "@/lib/reports/config";
import { readReportBody } from "@/lib/reports/body";
import { testCode } from "@/lib/reports/code";
import { countReportsToday, githubConfig, storeReport } from "@/lib/reports/github";
import { checkDailyLimit, checkIpLimit, hasSharedCounter } from "@/lib/reports/limits";
import { isAcceptedContentType, parseMeta } from "@/lib/reports/validate";

/**
 * Empfangsstelle für Fehlerberichte aus den Tikiz-Mods.
 * POST /api/report?game=&mod=&v=&gv=&lang=  Body: text/plain (UTF-8), höchstens 1 MB.
 * Antwort 200 {"code","info"} oder 400/413/429/503 {"error"}.
 */

const INFO_URL = "https://tikiz.dev/berichte";

function json(status: number, body: Record<string, unknown>): Response {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
  });
}

function clientIp(req: Request): string {
  const real = req.headers.get("x-real-ip");
  if (real) return real.trim();
  const forwarded = req.headers.get("x-forwarded-for");
  return forwarded ? forwarded.split(",")[0].trim() : "unknown";
}

/** Im Livebetrieb nur ablegen, wenn Ablage und Salz eingerichtet sind. */
function storageReady(): boolean {
  if (!githubConfig()) return false;
  if (process.env.VERCEL_ENV !== "production") return true;
  return Boolean(process.env.REPORTS_IP_SALT);
}

/**
 * Tagesgrenze: mit Redis über den gemeinsamen Zähler, sonst über die Zahl der heutigen Issues.
 * Seit 04.12.2026 werden echte Berichte auch ohne Redis angenommen. Die Stundengrenze je IP
 * zählt dann nur je Server-Instanz und gilt deshalb nur ungefähr.
 */
async function underDailyLimit(): Promise<boolean> {
  if (hasSharedCounter()) return checkDailyLimit();
  return (await countReportsToday(githubConfig()!)) < DAILY_LIMIT;
}

export async function POST(req: Request): Promise<Response> {
  const parsed = parseMeta(new URL(req.url).searchParams);
  if (!parsed.ok) return json(400, { error: `invalid ${parsed.field}` });
  const { meta } = parsed;

  if (!isAcceptedContentType(req.headers.get("content-type"))) {
    return json(400, { error: "content-type must be text/plain" });
  }

  const declared = Number(req.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > MAX_REPORT_BYTES) {
    return json(413, { error: "report too large" });
  }

  try {
    if (!(await checkIpLimit(clientIp(req)))) {
      return json(429, { error: "too many reports, try again later" });
    }
  } catch {
    return json(503, { error: "service unavailable" });
  }

  const body = await readReportBody(req.body, req.headers.get("content-encoding"));
  if (!body.ok) return json(body.status, { error: body.error });

  if (meta.isTest) {
    return json(200, { code: testCode(), test: true, info: INFO_URL });
  }

  if (!storageReady()) return json(503, { error: "service unavailable" });

  try {
    if (!(await underDailyLimit())) {
      return json(429, { error: "daily limit reached, try again tomorrow" });
    }
    const cfg = githubConfig()!;
    const userAgent = req.headers.get("user-agent") ?? "";
    const code = await storeReport(cfg, meta, body.text, body.bytes, userAgent);
    return json(200, { code, info: INFO_URL });
  } catch {
    return json(503, { error: "service unavailable" });
  }
}
