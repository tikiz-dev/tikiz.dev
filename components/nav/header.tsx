import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { LangToggle } from "@/components/i18n/lang-toggle";
import { T } from "@/components/i18n/t";

const NAV = [
  { en: "Mods", de: "Mods", href: "/#mods", mobile: true },
  { en: "Apps", de: "Apps", href: "/#apps", mobile: true },
  { en: "Bug reports", de: "Fehlerberichte", href: "/berichte", mobile: true },
  { en: "Contact", de: "Kontakt", href: "/#kontakt", mobile: false },
];

/** Feste Kopfzeile mit einfarbigem Hintergrund. Auf dem Handy dieselben Links als Text, ohne Menü. */
export function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[color:var(--color-border)] bg-[color:var(--color-surface)]">
      <div className="container-tx flex h-14 items-center justify-between gap-3">
        <Link href="/" className="shrink-0 transition-opacity hover:opacity-80" aria-label="Tikiz · Home">
          <Logo className="h-5 w-auto sm:h-6" />
        </Link>

        <div className="flex min-w-0 items-center gap-0.5 sm:gap-3">
          <nav aria-label="Main" className="flex items-center">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`${item.mobile ? "inline-flex" : "hidden md:inline-flex"} whitespace-nowrap px-1.5 py-1.5 text-[13px] sm:text-sm text-[color:var(--color-text-muted)] transition-colors hover:text-[color:var(--color-text)] sm:px-3`}
              >
                <T en={item.en} de={item.de} />
              </Link>
            ))}
          </nav>
          <LangToggle />
        </div>
      </div>
    </header>
  );
}
