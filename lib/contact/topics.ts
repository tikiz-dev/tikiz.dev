/** Feste Auswahl „Worum geht es?“. Eigene Datei, damit das Formular im Browser kein zod mitlädt. */
export const CONTACT_TOPICS = ["question", "idea", "software", "other"] as const;
export type ContactTopic = (typeof CONTACT_TOPICS)[number];
