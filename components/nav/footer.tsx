import Link from "next/link";
import { Container } from "@/components/ui/container";
import { T } from "@/components/i18n/t";
import { NEXUS_PROFILE } from "@/lib/nexus";

const LINK =
  "text-[color:var(--color-text-muted)] underline-offset-4 transition-colors hover:text-[color:var(--color-text)] hover:underline";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-20 border-t border-[color:var(--color-border)] py-10 text-sm">
      <Container>
        <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[color:var(--color-text-subtle)]">
          <span>© {year} Tikiz</span>
          <span aria-hidden>·</span>
          <a href={NEXUS_PROFILE} target="_blank" rel="noopener noreferrer" className={LINK}>
            <T en="MematiX on Nexus Mods" de="MematiX auf Nexus Mods" />
          </a>
          <span aria-hidden>·</span>
          <Link href="/berichte" className={LINK}>
            <T en="Bug reports" de="Fehlerberichte" />
          </Link>
          <span aria-hidden>·</span>
          <Link href="/impressum" className={LINK}>
            Impressum
          </Link>
          <span aria-hidden>·</span>
          <Link href="/datenschutz" className={LINK}>
            Datenschutz
          </Link>
        </p>
        <p className="mt-2 text-[color:var(--color-text-subtle)]">
          <T
            en="Not affiliated with the game developers."
            de="Nicht verbunden mit den Spieleentwicklern."
          />
        </p>
      </Container>
    </footer>
  );
}
