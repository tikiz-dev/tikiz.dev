import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

/** Externer Link als unterstrichener Text mit kleinem Pfeil. */
export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-[color:var(--color-brand-300)] underline underline-offset-4 decoration-[color:var(--color-brand-300)]/40 hover:decoration-[color:var(--color-brand-300)]"
    >
      {children}
      <ArrowUpRight className="size-3.5" />
    </a>
  );
}
