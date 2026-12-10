/**
 * Eigene Apps, feste Liste. Neue App oder neuer Stand: hier eintragen.
 * Ohne echtes Bild hat die Karte kein Bild, ohne fertige Seite keinen Link.
 */

export type AppStatus = "in-progress" | "available";

export type AppEntry = {
  slug: string;
  name: string;
  summaryEn: string;
  summaryDe: string;
  status: AppStatus;
  /** Seite der App, erst setzen, wenn es sie gibt. */
  url?: string;
  /** Echtes Bildschirmfoto unter public/, sonst weglassen. */
  image?: { src: string; width: number; height: number };
};

export const APPS: AppEntry[] = [
  {
    slug: "dossi",
    name: "Dossi",
    summaryEn: "A Mac app that collects everything on one topic on a single board: files, images and cards.",
    summaryDe: "Mac-App, die alles zu einem Thema auf einem Brett sammelt: Dateien, Bilder und Karten.",
    status: "in-progress",
  },
  {
    slug: "raumo",
    name: "Raumo",
    summaryEn:
      "An iPhone app that measures rooms with the LiDAR sensor and turns them into floor plans and measurement reports.",
    summaryDe:
      "iPhone-App, die Räume mit dem LiDAR-Sensor vermisst und daraus Grundrisse und Aufmaße erstellt.",
    status: "in-progress",
  },
];
