#!/usr/bin/env node
/**
 * Prüft die Empfangsstelle POST /api/report gegen einen laufenden Server.
 * Aufruf: node scripts/test-report-endpoint.mjs [Basis-URL]   (Standard http://localhost:3000)
 * Nutzt nur den Testmodus game=test, legt also nichts ab. Fall „echt ohne Ablage“ erwartet 503,
 * wenn lokal kein REPORTS_GITHUB_TOKEN gesetzt ist.
 */
import { gzipSync } from "node:zlib";

const BASE = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
const ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const params = "mod=tikiz.branchmanager&v=1.3.0.9&gv=1.0.2&lang=de";
const sample = "Tikiz report\nGame: PC Store Together\nMods: BepInEx 5.4.23\nLog:\n[Info] ok\n";

let run = 0;
const ip = () => `198.51.100.${++run}`; // je Fall eigene Test-IP, damit die Stundengrenze nicht stört
let failed = 0;

async function post(query, body, headers = {}, fixedIp) {
  return fetch(`${BASE}/api/report?${query}`, {
    method: "POST",
    headers: { "Content-Type": "text/plain; charset=utf-8", "User-Agent": "TikizMods/test", "x-real-ip": fixedIp ?? ip(), ...headers },
    body,
  });
}

async function check(name, res, status, test) {
  let data = null;
  try { data = await res.json(); } catch {}
  const ok = res.status === status && (!test || test(data));
  if (!ok) failed++;
  console.log(`${ok ? "OK  " : "FEHL"} ${name}: ${res.status} ${JSON.stringify(data)}`);
}

const codeRe = new RegExp(`^T[${ALPHABET}]{4}$`);

await check("GET nicht erlaubt", await fetch(`${BASE}/api/report`), 405);
await check("Spiel fehlt", await post(params, sample), 400, (d) => d?.error === "invalid game");
await check("Spiel ungültig", await post(`game=PC Store&${params}`, sample), 400);
await check("Version fehlt", await post("game=test&mod=x&gv=1&lang=de", sample), 400, (d) => d?.error === "invalid v");
await check("falscher Content-Type", await post(`game=test&${params}`, "{}", { "Content-Type": "application/json" }), 400);
await check("leerer Bericht", await post(`game=test&${params}`, ""), 400);
await check("kein UTF-8", await post(`game=test&${params}`, Buffer.from([0x54, 0x65, 0xff, 0xfe, 0x41, 0x41, 0x41, 0x41, 0x41, 0x41, 0x41])), 400, (d) => d?.error === "report is not utf-8");
await check("zu groß (1,1 MB)", await post(`game=test&${params}`, "x".repeat(1100 * 1024)), 413);
await check("genau 1 MB geht", await post(`game=test&${params}`, "x".repeat(1024 * 1024)), 200);
await check("Testmodus", await post(`game=test&${params}`, sample), 200,
  (d) => codeRe.test(d?.code) && d?.test === true && d?.info === "https://tikiz.dev/berichte");
await check("Testmodus gzip", await post(`game=test&${params}`, gzipSync(sample), { "Content-Encoding": "gzip" }), 200, (d) => codeRe.test(d?.code));
await check("gzip zu groß entpackt", await post(`game=test&${params}`, gzipSync("y".repeat(2 * 1024 * 1024)), { "Content-Encoding": "gzip" }), 413);

const sameIp = "203.0.113.77";
for (let i = 1; i <= 7; i++) await check(`viele Berichte hintereinander ${i}/7`, await post(`game=test&${params}`, sample, {}, sameIp), 200);

// Legt mit eingerichteter Ablage einen echten Bericht an. Deshalb nur prüfen, wenn keine Ablage da ist.
const health = await (await fetch(`${BASE}/api/report/health`)).json().catch(() => ({}));
if (!health.storage) await check("echter Bericht ohne Ablage", await post(`game=pcstore&${params}`, sample), 503);
await check("Statusabfrage", await fetch(`${BASE}/api/report/health`), 200, (d) => typeof d?.ok === "boolean");

console.log(failed ? `\n${failed} Fall/Fälle fehlgeschlagen` : "\nAlle Fälle bestanden");
process.exit(failed ? 1 : 0);
