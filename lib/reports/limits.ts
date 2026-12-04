import { DAILY_LIMIT, IP_LIMIT, IP_WINDOW_SECONDS } from "./config";

/**
 * Zähler gegen Missbrauch.
 * Mit Upstash Redis (Vercel Marketplace) zählt er über alle Server-Instanzen hinweg.
 * Ohne Redis zählt er im Speicher. Das reicht nur lokal und in der Vorschau.
 */

type Counter = (key: string, ttlSeconds: number) => Promise<number>;

function redisConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL ?? process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN ?? process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

export function hasSharedCounter(): boolean {
  return redisConfig() !== null;
}

const memory = new Map<string, { count: number; expiresAt: number }>();

const memoryCounter: Counter = async (key, ttlSeconds) => {
  const now = Date.now();
  const entry = memory.get(key);
  if (!entry || entry.expiresAt <= now) {
    memory.set(key, { count: 1, expiresAt: now + ttlSeconds * 1000 });
    return 1;
  }
  const next = { ...entry, count: entry.count + 1 };
  memory.set(key, next);
  return next.count;
};

function redisCounter(url: string, token: string): Counter {
  return async (key, ttlSeconds) => {
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify([
        ["INCR", key],
        ["EXPIRE", key, String(ttlSeconds), "NX"],
      ]),
      signal: AbortSignal.timeout(3000),
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`counter ${res.status}`);
    const data = (await res.json()) as Array<{ result?: number; error?: string }>;
    const count = data[0]?.result;
    if (typeof count !== "number") throw new Error("counter result");
    return count;
  };
}

function counter(): Counter {
  const cfg = redisConfig();
  return cfg ? redisCounter(cfg.url, cfg.token) : memoryCounter;
}

/** Macht die IP unkenntlich. Gespeichert wird nur dieser Wert, eine Stunde lang. */
async function hashIp(ip: string): Promise<string> {
  const salt = process.env.REPORTS_IP_SALT ?? "tikiz-reports-dev";
  const data = new TextEncoder().encode(`${salt}:${ip}`);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest).slice(0, 16), (b) =>
    b.toString(16).padStart(2, "0"),
  ).join("");
}

export async function checkIpLimit(ip: string): Promise<boolean> {
  const count = await counter()(`reports:ip:${await hashIp(ip)}`, IP_WINDOW_SECONDS);
  return count <= IP_LIMIT;
}

export async function checkDailyLimit(now: Date = new Date()): Promise<boolean> {
  const day = now.toISOString().slice(0, 10);
  const count = await counter()(`reports:day:${day}`, 2 * 24 * 60 * 60);
  return count <= DAILY_LIMIT;
}

/** Nur für Tests: leert den Speicher-Zähler. */
export function resetMemoryCounter(): void {
  memory.clear();
}
