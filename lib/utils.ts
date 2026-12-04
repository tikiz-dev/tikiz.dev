import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind utility classes safely. Use everywhere className is composed
 * from multiple sources (props, variants, conditionals).
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const SITE = {
  name: "Tikiz",
  tagline: "Mods für PC-Spiele",
  taglineEn: "Mods for PC games",
  description:
    "Kostenlose Mods von Tikiz für PC Store Together, TCG Card Shop Simulator und Schedule I. Auf Nexus Mods als MematiX.",
  descriptionEn:
    "Free mods by Tikiz for PC Store Together, TCG Card Shop Simulator and Schedule I. On Nexus Mods as MematiX.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://tikiz.dev",
  /**
   * Until a real mailbox for tikiz.dev is set up (Mailbox.org, Cloudflare
   * Email Routing, Google Workspace, …), route all contact through the
   * existing Weserbergland Dienstleistungen inbox — same legal entity,
   * already receiving mail. Swap back to `hallo@tikiz.dev` once the
   * mailbox is live.
   */
  email: "info@weserbergland-dienstleistungen.de",
  emailEn: "info@weserbergland-dienstleistungen.de",
  social: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

/**
 * Legal entity behind tikiz.dev. Webentwicklung läuft unter dem
 * bestehenden Einzelunternehmen "Weserbergland Dienstleistungen"
 * (Inhaber: Özgür Tikiz) als zusätzlicher Geschäftsbereich.
 */
export const COMPANY = {
  legalName: "Weserbergland Dienstleistungen",
  owner: "Özgür Tikiz",
  street: "Chamissostraße 23",
  zip: "31785",
  city: "Hameln",
  country: "Deutschland",
  phone: "+49 5151 7103786",
  mobile: "+49 176 84423764",
  /* Geschäfts-E-Mail für die Webdev-Marke. Eingehende Mails an die
     bestehende info@-Adresse werden weitergeleitet bis tikiz.dev/MX live
     ist. */
  email: SITE.email,
  vatId: "DE322581796",
  taxId: "22/144/16255",
} as const;

