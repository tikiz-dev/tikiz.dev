import { CODE_ALPHABET, CODE_LENGTH } from "./config";

/**
 * Zufälliger Code aus dem eindeutigen Zeichenvorrat.
 * Gleichverteilt: Bytes oberhalb des größten Vielfachen der Alphabetlänge werden verworfen.
 */
export function randomCode(length: number = CODE_LENGTH): string {
  const n = CODE_ALPHABET.length;
  const limit = 256 - (256 % n);
  let out = "";
  while (out.length < length) {
    const bytes = new Uint8Array(length * 2);
    crypto.getRandomValues(bytes);
    for (const b of bytes) {
      if (b < limit && out.length < length) out += CODE_ALPHABET[b % n];
    }
  }
  return out;
}

/** Testcodes beginnen mit „T“, damit sie nie mit echten Berichten verwechselt werden. */
export function testCode(): string {
  return "T" + randomCode(CODE_LENGTH - 1);
}

/** Codes für echte Berichte beginnen nie mit „T“ (das Erkennungszeichen der Testcodes). */
export function reportCode(): string {
  for (;;) {
    const code = randomCode();
    if (code[0] !== "T") return code;
  }
}

export function isValidCode(code: string): boolean {
  if (code.length !== CODE_LENGTH) return false;
  return [...code].every((c) => CODE_ALPHABET.includes(c));
}
