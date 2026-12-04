import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { GAMES, MOD_COUNT, NEXUS_PROFILE, nexusUrl, type Game } from "@/lib/mods";

export const metadata: Metadata = {
  title: { absolute: "Tikiz · Mods for PC Store Together, TCG Card Shop Simulator and Schedule I" },
  description: `${MOD_COUNT} free mods by Tikiz for PC Store Together, TCG Card Shop Simulator and Schedule I. English and German. On Nexus Mods as MematiX.`,
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <div lang="en">
      <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 bg-hero-radial">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-noise opacity-60 mix-blend-overlay" />
        <Container className="relative">
          <ScrollReveal>
            <Badge dot tone="brand">
              {MOD_COUNT} mods · 3 games · free
            </Badge>
            <h1 className="display-1 mt-6 max-w-4xl">
              Mods that take the <span className="text-gradient-brand">busywork</span> off your
              shop.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[color:var(--color-text-muted)]">
              Small, separate mods for PC Store Together and TCG Card Shop Simulator, plus a full
              German translation of Schedule I. Install only the ones you want. Every mod speaks
              English and German.
            </p>
            <p lang="de" className="mt-3 max-w-2xl text-sm text-[color:var(--color-text-subtle)]">
              Kleine Mods für PC Store Together und TCG Card Shop Simulator, dazu eine deutsche
              Übersetzung für Schedule I. Alle Mods gibt es auf Englisch und Deutsch.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#mods" size="lg" withArrow>
                Browse the mods
              </ButtonLink>
              <ButtonLink
                href={NEXUS_PROFILE}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="secondary"
              >
                MematiX on Nexus
              </ButtonLink>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <div id="mods" className="scroll-mt-24">
        {GAMES.map((game) => (
          <GameSection key={game.slug} game={game} />
        ))}
      </div>

      <section className="py-20">
        <Container>
          <ScrollReveal className="grid gap-10 rounded-3xl border border-white/10 bg-white/[0.03] p-8 sm:p-12 md:grid-cols-[1.2fr_1fr]">
            <div>
              <p className="eyebrow">Something broken?</p>
              <h2 className="display-3 mt-4">Report it right from the game.</h2>
              <p className="mt-5 max-w-xl text-[color:var(--color-text-muted)]">
                In the PC Store Together mods, open{" "}
                <strong className="text-[color:var(--color-text)]">
                  Settings › Tikiz-Mods › Report a problem
                </strong>{" "}
                and click the mod that has the problem. The mod sends us a bug report, shows you a
                short code and opens its Nexus page. The code is already in your clipboard: paste it
                into your comment, and we know which report is yours.
              </p>
              <p className="mt-3 max-w-xl text-sm text-[color:var(--color-text-subtle)]">
                TCG Card Shop Simulator and Schedule I: please leave a comment on the mod&apos;s Nexus
                page.
              </p>
            </div>
            <div className="flex flex-col justify-end gap-3">
              <ButtonLink href="/berichte" variant="secondary" withArrow>
                What a report contains
              </ButtonLink>
              <p className="text-sm text-[color:var(--color-text-subtle)]">
                Sent only after your click. Read only by us. Deleted after 90 days.
              </p>
            </div>
          </ScrollReveal>
        </Container>
      </section>
    </div>
  );
}

function GameSection({ game }: { game: Game }) {
  return (
    <section id={game.slug} className="scroll-mt-24 border-t border-white/5 py-20">
      <Container>
        <ScrollReveal className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">
              {game.mods.length} {game.mods.length === 1 ? "mod" : "mods"}
            </p>
            <h2 className="display-3 mt-3">{game.title}</h2>
            <p className="mt-4 text-sm text-[color:var(--color-text-muted)]">
              <span className="text-[color:var(--color-text)]">Needs:</span> {game.requires}
            </p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
              <ExternalLink href={game.steamUrl}>Game on Steam</ExternalLink>
              <ExternalLink href={game.repo}>Install guide</ExternalLink>
            </div>
          </div>

          <ul className="divide-y divide-white/5 border-y border-white/5">
            {game.mods.map((mod) => (
              <li key={mod.nexusId}>
                <Link
                  href={nexusUrl(game, mod)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group grid grid-cols-[1fr_auto] items-start gap-4 py-5 transition-colors hover:bg-white/[0.02] sm:px-3"
                >
                  <div>
                    <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                      <span className="text-lg font-semibold text-[color:var(--color-text)]">
                        Tikiz {mod.name}
                      </span>
                      <span className="font-mono text-xs text-[color:var(--color-text-subtle)]">
                        v{mod.version}
                      </span>
                    </p>
                    <p className="mt-1.5 text-[15px] text-[color:var(--color-text-muted)]">
                      {mod.summary}
                    </p>
                  </div>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm text-[color:var(--color-brand-300)]">
                    Nexus
                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </ScrollReveal>
      </Container>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 text-[color:var(--color-brand-300)] underline-offset-4 hover:underline"
    >
      {children}
      <ArrowUpRight className="size-3.5" />
    </a>
  );
}
