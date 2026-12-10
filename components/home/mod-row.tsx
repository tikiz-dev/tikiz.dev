import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { T } from "@/components/i18n/t";
import type { ModEntry } from "@/lib/mods-data";

/** Eine Mod als Zeile: Bild links, Text rechts. Links nur zu Nexus (Hauptweg) und GitHub, keine Downloads hier. */
export function ModRow({
  mod,
  githubUrl,
  eager = false,
}: {
  mod: ModEntry;
  githubUrl?: string;
  eager?: boolean;
}) {
  return (
    <li
      className={`grid gap-5 py-8 ${mod.imageUrl ? "sm:grid-cols-[minmax(0,200px)_minmax(0,1fr)] sm:gap-8" : ""}`}
    >
      {mod.imageUrl && (
      <a
        href={mod.nexusUrl}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={-1}
        aria-hidden
        className="block overflow-hidden rounded-[6px]"
      >
        <Image
          src={mod.imageUrl}
          alt=""
          width={960}
          height={540}
          loading={eager ? "eager" : "lazy"}
          sizes="(min-width: 640px) 200px, 100vw"
          className="aspect-video h-auto w-full object-cover"
        />
      </a>
      )}
      <div>
        <h3 className="text-lg font-semibold text-[color:var(--color-text)]">
          {mod.name}
          {mod.version && (
            <span className="ml-2 font-mono text-xs font-normal text-[color:var(--color-text-subtle)]">
              {mod.version}
            </span>
          )}
        </h3>
        <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-[color:var(--color-text-muted)]">
          <T en={mod.summaryEn} de={mod.summaryDe} />
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          <a
            href={mod.nexusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-[6px] bg-[color:var(--color-brand-400)] px-3.5 font-medium text-[color:var(--color-canvas-950)] transition-colors hover:bg-[color:var(--color-brand-300)]"
          >
            <T en="Get it on Nexus" de="Auf Nexus laden" />
            <ArrowUpRight className="size-3.5" />
          </a>
          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[color:var(--color-text-muted)] underline-offset-4 hover:text-[color:var(--color-text)] hover:underline"
            >
              GitHub
              <ArrowUpRight className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </li>
  );
}
