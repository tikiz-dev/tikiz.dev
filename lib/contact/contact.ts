import { z } from "zod";
import { CONTACT_TOPICS, type ContactTopic } from "@/lib/contact/topics";

/**
 * Nachrichten aus dem Kontaktformular auf der Startseite. Abgelegt wie die Spielvorschläge:
 * Zweig `contact/<CODE>` mit contact.txt (nach 90 Tagen gelöscht), dazu ein Issue nur mit Code und Thema.
 * E-Mail, Name und Nachricht schreibt der Besucher selbst, sie kommen deshalb nie ins Issue.
 * Das Thema ist eine feste Auswahl, damit im Issue sicher kein Freitext landet.
 */

export const MAX_CONTACT_BYTES = 8 * 1024;
export const CONTACT_DAILY_LIMIT = 30;


/** Deutsche Bezeichnung für Issue und Datei. */
const TOPIC_TEXT: Record<ContactTopic, string> = {
  question: "Frage",
  idea: "Wunsch oder Idee",
  software: "Software ansehen",
  other: "Sonstiges",
};

export const contactSchema = z.object({
  email: z.string().trim().max(200).pipe(z.email()),
  message: z.string().trim().min(2).max(3000),
  name: z
    .string()
    .trim()
    .max(80)
    .optional()
    .transform((v) => (v ? v : undefined)),
  topic: z
    .union([z.enum(CONTACT_TOPICS), z.literal("")])
    .optional()
    .transform((v) => (v ? v : undefined)),
  lang: z.enum(["en", "de"]).default("en"),
  /** Unsichtbares Feld gegen Bots. Wer es ausfüllt, bekommt eine Scheinantwort. */
  website: z.string().max(200).optional(),
});

export type ContactMessage = z.infer<typeof contactSchema>;

export function topicText(topic: ContactTopic | undefined): string {
  return topic ? TOPIC_TEXT[topic] : "ohne Thema";
}

export function buildContactFile(code: string, m: ContactMessage, receivedAt: Date): string {
  return [
    `Code: ${code}`,
    `Received: ${receivedAt.toISOString()}`,
    `Language: ${m.lang}`,
    `Topic: ${topicText(m.topic)}`,
    "----------------------------------------",
    `Email: ${m.email}`,
    `Name: ${m.name ?? "(none)"}`,
    "Message:",
    m.message,
    "",
  ].join("\n");
}

export function buildContactIssue(repo: string, code: string, topic: ContactTopic | undefined, receivedAt: Date): string {
  return [
    `| | |`,
    `|---|---|`,
    `| Code | \`${code}\` |`,
    `| Art | Kontakt |`,
    `| Thema | ${topicText(topic)} |`,
    `| Empfangen | ${receivedAt.toISOString()} |`,
    ``,
    `Nachricht lesen: https://github.com/${repo}/blob/contact/${code}/contact.txt`,
    ``,
    `Der Zweig contact/${code} wird nach 90 Tagen automatisch gelöscht.`,
  ].join("\n");
}
