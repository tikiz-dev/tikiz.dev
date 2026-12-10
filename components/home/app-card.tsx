import Image from "next/image";
import { T } from "@/components/i18n/t";
import { ExternalLink } from "@/components/home/external-link";
import type { AppEntry } from "@/lib/apps";

const STATUS = {
  "in-progress": { en: "In progress", de: "In Arbeit" },
  available: { en: "Available", de: "Verfügbar" },
} as const;

/** Eine App: Name, Stand, ein Satz. Bild und Link nur, wenn es sie wirklich gibt. */
export function AppCard({ app }: { app: AppEntry }) {
  const status = STATUS[app.status];
  return (
    <li className="rounded-[6px] border border-[color:var(--color-border)] p-6">
      {app.image && (
        <Image
          src={app.image.src}
          alt=""
          width={app.image.width}
          height={app.image.height}
          sizes="(min-width: 768px) 360px, 100vw"
          className="mb-5 h-auto w-full rounded-[4px]"
        />
      )}
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="text-lg font-semibold">{app.name}</h3>
        <span className="text-sm text-[color:var(--color-text-subtle)]">
          <T en={status.en} de={status.de} />
        </span>
      </div>
      <p className="mt-2 text-[15px] leading-relaxed text-[color:var(--color-text-muted)]">
        <T en={app.summaryEn} de={app.summaryDe} />
      </p>
      {app.url && (
        <p className="mt-4 text-sm">
          <ExternalLink href={app.url}>
            <T en="Open" de="Öffnen" />
          </ExternalLink>
        </p>
      )}
    </li>
  );
}
