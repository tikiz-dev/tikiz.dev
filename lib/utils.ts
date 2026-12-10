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
  social: {
    github: "https://github.com/",
    linkedin: "https://www.linkedin.com/",
  },
} as const;

/**
 * Betreiber von tikiz.dev: eine Privatperson. Angaben nach § 18 Abs. 1 MStV.
 * `email` ist Özgürs private Adresse (festgelegt 10.12.2026). Ist sie leer, blenden Impressum und
 * Datenschutz die E-Mail-Zeilen aus.
 */
export const OPERATOR: {
  name: string;
  street: string;
  zip: string;
  city: string;
  country: string;
  email: string | null;
} = {
  name: "Özgür Tikiz",
  street: "Chamissostraße 23",
  zip: "31785",
  city: "Hameln",
  country: "Deutschland",
  email: "o.tikiz92@gmail.com",
};
