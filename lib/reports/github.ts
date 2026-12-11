import { DEFAULT_REPORTS_REPO, GITHUB_TIMEOUT_MS } from "./config";
import { reportCode } from "./code";
import type { ReportMeta } from "./validate";
import { parseReportKind, parseReportMods, type ReportKind } from "./form";

/**
 * Ablage im privaten Repository: je Bericht ein eigener Zweig `report/<CODE>` mit `report.txt`.
 * Ein Zweig statt einer Datei auf main, damit das Löschen nach 90 Tagen den Bericht wirklich entfernt
 * (eine gelöschte Datei bliebe sonst in der Git-Historie lesbar).
 * Das Issue enthält nur Code und Versionen, keinen Berichtstext: Issue-Änderungen bleiben bei GitHub
 * in der Bearbeitungshistorie sichtbar und lassen sich nicht automatisch löschen.
 */

export type GitHubConfig = { token: string; repo: string };

export function githubConfig(): GitHubConfig | null {
  const token = process.env.REPORTS_GITHUB_TOKEN;
  if (!token) return null;
  return { token, repo: process.env.REPORTS_GITHUB_REPO ?? DEFAULT_REPORTS_REPO };
}

class GitHubError extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

async function gh<T>(cfg: GitHubConfig, path: string, body: unknown): Promise<T> {
  const res = await fetch(`https://api.github.com/repos/${cfg.repo}${path}`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "Content-Type": "application/json",
      "User-Agent": "tikiz.dev-reports",
    },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) throw new GitHubError(res.status, `GitHub ${path} ${res.status}`);
  return (await res.json()) as T;
}

/**
 * Zählt die heute (UTC) angelegten Berichts-Issues. Ersatz für den Tageszähler, solange kein Redis
 * eingerichtet ist. Die GitHub-Suche hinkt einige Sekunden hinterher, für eine Obergrenze reicht das.
 */
export const SUGGESTION_LABEL = "game-suggestion";
/** Nachrichten aus dem Kontaktformular, zählen ebenfalls nicht zu den Berichten. */
export const CONTACT_LABEL = "contact";

export async function countReportsToday(
  cfg: GitHubConfig,
  now: Date = new Date(),
  filter: string = `-label:${SUGGESTION_LABEL} -label:${CONTACT_LABEL}`,
): Promise<number> {
  const day = now.toISOString().slice(0, 10);
  const q = encodeURIComponent(`repo:${cfg.repo} is:issue created:>=${day} ${filter}`);
  const res = await fetch(`https://api.github.com/search/issues?q=${q}&per_page=1`, {
    headers: {
      Authorization: `Bearer ${cfg.token}`,
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "tikiz.dev-reports",
    },
    signal: AbortSignal.timeout(GITHUB_TIMEOUT_MS),
    cache: "no-store",
  });
  if (!res.ok) throw new GitHubError(res.status, `GitHub search ${res.status}`);
  const data = (await res.json()) as { total_count?: number };
  if (typeof data.total_count !== "number") throw new Error("search result");
  return data.total_count;
}

export function buildReportFile(
  code: string,
  meta: ReportMeta,
  text: string,
  receivedAt: Date,
  userAgent: string,
): string {
  const header = [
    `Code: ${code}`,
    `Received: ${receivedAt.toISOString()}`,
    `Game: ${meta.game}`,
    `Mod: ${meta.mod}`,
    `Mod version: ${meta.v}`,
    `Game version: ${meta.gv}`,
    `Language: ${meta.lang}`,
    `User-Agent: ${userAgent.slice(0, 120)}`,
  ].join("\n");
  return `${header}\n----------------------------------------\n${text}`;
}

const KIND_LABEL: Record<ReportKind, string> = { bug: "bug", suggestion: "suggestion" };
const KIND_TEXT: Record<ReportKind, string> = { bug: "Fehler", suggestion: "Vorschlag" };

type IssueFacts = { code: string; meta: ReportMeta; kind: ReportKind; mods: string | null };

function buildIssueBody(
  cfg: GitHubConfig,
  { code, meta, kind, mods }: IssueFacts,
  receivedAt: Date,
  bytes: number,
): string {
  return [
    `| | |`,
    `|---|---|`,
    `| Code | \`${code}\` |`,
    `| Art | ${KIND_TEXT[kind]} |`,
    `| Empfangen | ${receivedAt.toISOString()} |`,
    `| Spiel | ${meta.game} |`,
    `| Mod | ${mods ?? meta.mod} |`,
    `| Mod-Version | ${meta.v} |`,
    `| Spielversion | ${meta.gv} |`,
    `| Sprache | ${meta.lang} |`,
    `| Größe | ${Math.round(bytes / 1024)} KB |`,
    ``,
    `Bericht lesen: https://github.com/${cfg.repo}/blob/report/${code}/report.txt`,
    ``,
    `Oder im Terminal:`,
    "```",
    `gh api "repos/{owner}/{repo}/contents/report.txt?ref=report/${code}" -H "Accept: application/vnd.github.raw"`,
    "```",
    ``,
    `Der Zweig report/${code} wird nach 90 Tagen automatisch gelöscht.`,
  ].join("\n");
}

type BranchEntry = {
  /** Zweig `<prefix>/<CODE>`, zum Beispiel `report` oder `suggestion`. */
  prefix: string;
  fileName: string;
  content: string;
  commitMessage: string;
  issue: { title: string; body: string; labels: string[] };
};

/**
 * Legt einen Eintrag auf einem eigenen Zweig ab, dazu ein Issue nur mit Metadaten, und gibt den Code zurück.
 * Bei einem schon vergebenen Code wird neu gewürfelt.
 */
export async function storeOnBranch(
  cfg: GitHubConfig,
  build: (code: string) => BranchEntry,
): Promise<string> {
  for (let attempt = 0; attempt < 3; attempt++) {
    const code = reportCode();
    const entry = build(code);
    const blob = await gh<{ sha: string }>(cfg, "/git/blobs", {
      content: Buffer.from(entry.content, "utf-8").toString("base64"),
      encoding: "base64",
    });
    const tree = await gh<{ sha: string }>(cfg, "/git/trees", {
      tree: [{ path: entry.fileName, mode: "100644", type: "blob", sha: blob.sha }],
    });
    const commit = await gh<{ sha: string }>(cfg, "/git/commits", {
      message: entry.commitMessage,
      tree: tree.sha,
      parents: [],
    });
    try {
      await gh(cfg, "/git/refs", { ref: `refs/heads/${entry.prefix}/${code}`, sha: commit.sha });
    } catch (err) {
      if (err instanceof GitHubError && err.status === 422) continue; // Code schon vergeben
      throw err;
    }
    try {
      await gh(cfg, "/issues", entry.issue);
    } catch {
      // Eintrag liegt sicher ab. Ein fehlendes Issue soll niemanden um seinen Code bringen.
    }
    return code;
  }
  throw new Error("no free code");
}

/** Legt den Bericht ab und gibt den Code zurück. */
export async function storeReport(
  cfg: GitHubConfig,
  meta: ReportMeta,
  text: string,
  bytes: number,
  userAgent: string,
  receivedAt: Date = new Date(),
): Promise<string> {
  const kind = parseReportKind(text);
  const mods = parseReportMods(text);
  return storeOnBranch(cfg, (code) => ({
    prefix: "report",
    fileName: "report.txt",
    content: buildReportFile(code, meta, text, receivedAt, userAgent),
    commitMessage: `Bericht ${code} (${meta.mod} ${meta.v})`,
    issue: {
      title: `${code} ${KIND_TEXT[kind]} · ${(mods ?? meta.mod).slice(0, 100)} ${meta.v}`,
      body: buildIssueBody(cfg, { code, meta, kind, mods }, receivedAt, bytes),
      labels: [KIND_LABEL[kind]],
    },
  }));
}
