import { TEST_GAME } from "./config";

export type ReportMeta = {
  game: string;
  mod: string;
  v: string;
  gv: string;
  lang: string;
  isTest: boolean;
};

const PATTERNS = {
  game: /^[a-z0-9]{2,20}$/,
  mod: /^[A-Za-z0-9._-]{1,64}$/,
  v: /^[A-Za-z0-9._+-]{1,32}$/,
  gv: /^[A-Za-z0-9._+ -]{1,40}$/,
  lang: /^[a-z]{2,3}(-[A-Za-z]{2,4})?$/,
} as const;

type Field = keyof typeof PATTERNS;

/** Prüft die Query-Parameter. Gibt die Werte zurück oder den Namen des ersten fehlerhaften Feldes. */
export function parseMeta(
  params: URLSearchParams,
): { ok: true; meta: ReportMeta } | { ok: false; field: Field } {
  const values = {} as Record<Field, string>;
  for (const field of Object.keys(PATTERNS) as Field[]) {
    const raw = (params.get(field) ?? "").trim();
    if (!PATTERNS[field].test(raw)) return { ok: false, field };
    values[field] = raw;
  }
  return { ok: true, meta: { ...values, isTest: values.game === TEST_GAME } };
}

/** Erlaubt sind text/plain (mit beliebigem charset) oder gar keine Angabe. */
export function isAcceptedContentType(header: string | null): boolean {
  if (!header) return true;
  return header.toLowerCase().split(";")[0].trim() === "text/plain";
}
