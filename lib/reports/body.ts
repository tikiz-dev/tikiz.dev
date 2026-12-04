import { MAX_REPORT_BYTES, MIN_REPORT_CHARS } from "./config";

export type BodyResult =
  | { ok: true; text: string; bytes: number }
  | { ok: false; status: 400 | 413; error: string };

/** Liest höchstens `limit` Bytes. Gibt null zurück, sobald es mehr werden. */
async function readCapped(
  stream: ReadableStream<Uint8Array>,
  limit: number,
): Promise<Uint8Array | null> {
  const reader = stream.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > limit) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const out = new Uint8Array(total);
  let offset = 0;
  for (const c of chunks) {
    out.set(c, offset);
    offset += c.byteLength;
  }
  return out;
}

/**
 * Liest den Bericht: optional gzip-komprimiert, höchstens MAX_REPORT_BYTES nach dem Entpacken,
 * gültiges UTF-8, nicht leer.
 */
export async function readReportBody(
  body: ReadableStream<Uint8Array> | null,
  contentEncoding: string | null,
): Promise<BodyResult> {
  if (!body) return { ok: false, status: 400, error: "empty report" };

  const encoding = (contentEncoding ?? "").toLowerCase().trim();
  let stream = body;
  if (encoding === "gzip") {
    stream = body.pipeThrough(
      new DecompressionStream("gzip") as unknown as ReadableWritablePair<Uint8Array, Uint8Array>,
    );
  } else if (encoding && encoding !== "identity") {
    return { ok: false, status: 400, error: "unsupported encoding" };
  }

  let bytes: Uint8Array | null;
  try {
    bytes = await readCapped(stream, MAX_REPORT_BYTES);
  } catch {
    return { ok: false, status: 400, error: "unreadable report" };
  }
  if (bytes === null) return { ok: false, status: 413, error: "report too large" };

  let text: string;
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return { ok: false, status: 400, error: "report is not utf-8" };
  }
  if (text.trim().length < MIN_REPORT_CHARS) {
    return { ok: false, status: 400, error: "empty report" };
  }
  return { ok: true, text, bytes: bytes.byteLength };
}
