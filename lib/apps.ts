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
    summaryEn:
      "A free canvas for everything on one topic: PDFs, images, documents, spreadsheets, audio and video, plus notes and to-dos. Your files stay where they are, and Dossi finds them even after you move them.",
    summaryDe:
      "Eine freie Fläche für alles zu einem Thema: PDFs, Bilder, Dokumente, Tabellen, Audio und Video, dazu Notizen und Aufgaben. Deine Dateien bleiben, wo sie sind, und Dossi findet sie auch nach dem Verschieben wieder.",
    status: "in-progress",
  },
  {
    slug: "raumo",
    name: "Raumo",
    summaryEn:
      "Measures rooms with the LiDAR sensor, even across several floors. AI recognizes windows, doors and furnishings and turns them into a floor plan, 3D view, areas and a finished PDF. No account, no cloud.",
    summaryDe:
      "Vermisst Räume mit dem LiDAR-Sensor, auch über mehrere Etagen. Eine KI erkennt Fenster, Türen und Einrichtung, daraus entstehen Grundriss, 3D-Ansicht, Flächen und ein fertiges PDF. Kein Konto, keine Cloud.",
    status: "in-progress",
  },
];
