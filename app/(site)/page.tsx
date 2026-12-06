import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { ScrollReveal } from "@/components/animations/scroll-reveal";
import { getGames, totalMods, type Game } from "@/lib/games";
import { NEXUS_PROFILE } from "@/lib/nexus";

// Die Spieleliste kommt aus tikiz-dev/tikiz-mods-site und wird stündlich neu eingelesen.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Tikiz · Free mods for PC games" },
  description:
    "Free mods by Tikiz for PC games, in English and German. All mods are on Nexus Mods as MematiX.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const games = await getGames();
  const mods = totalMods(games);
  const gameWord = games.length === 1 ? "game" : "games";

  return (
    <div lang="en">
      <section className="relative isolate overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-20 bg-hero-radial">
        <div aria-hidden className="absolute inset-0 bg-grid opacity-30" />
        <div aria-hidden className="absolute inset-0 bg-noise opacity-60 mix-blend-overlay" />
        <Container className="relative">
          <ScrollReveal>
            <Badge dot tone="brand">
              {mods > 0 ? `${mods} mods · ` : ""}
              {games.length} {gameWord} · free
            </Badge>
            <h1 className="display-1 mt-6 max-w-4xl">
              Mods that take the <span className="text-gradient-brand">busywork</span> off your
              shop.
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-[color:var(--color-text-muted)]">
              Small, separate mods you can mix as you like. Pick a game below to see all of its mods
              on Nexus Mods. Every mod speaks English and German.
            </p>
            <p lang="de" className="mt-3 max-w-2xl text-sm text-[color:var(--color-text-subtle)]">
              Kleine Mods, die du beliebig kombinieren kannst. Wähl unten ein Spiel, dann siehst du
              alle Mods dazu auf Nexus Mods. Alle Mods gibt es auf Englisch und Deutsch.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <ButtonLink href="#games" size="lg" withArrow>
                Pick a game
              </ButtonLink>
              <ButtonLink
                href={`${NEXUS_PROFILE}/mods`}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                variant="secondary"
              >
                All mods on Nexus
              </ButtonLink>
            </div>
          </ScrollReveal>
        </Container>
      </section>

      <section id="games" aria-label="Games" className="scroll-mt-24 border-t border-white/5 py-20">
        <Container>
          <ScrollReveal>
            <p className="eyebrow">Games we mod</p>
            <ul className="mt-8 divide-y divide-white/5 border-y border-white/5">
              {games.map((game) => (
                <GameRow key={game.slug} game={game} />
              ))}
            </ul>
          </ScrollReveal>
        </Container>
      </section>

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

function GameRow({ game }: { game: Game }) {
  const countLabel = game.modCount
    ? `${game.modCount} ${game.modCount === 1 ? "mod" : "mods"}`
    : null;
  return (
    <li id={game.slug} className="scroll-mt-28">
      <div className="grid gap-6 py-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-[color:var(--color-text-subtle)]">
            {[countLabel, game.requires && `Needs ${game.requires}`].filter(Boolean).join(" · ")}
          </p>
          <h2 className="display-3 mt-2">{game.title}</h2>
          {game.summary && (
            <p className="mt-3 max-w-xl text-[15px] text-[color:var(--color-text-muted)]">
              {game.summary}
            </p>
          )}
        </div>
        <div className="flex flex-col items-start gap-4 md:items-end">
          <ButtonLink href={game.nexusUrl} target="_blank" rel="noopener noreferrer" withArrow>
            {game.title} mods on Nexus
          </ButtonLink>
          <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
            {game.steamUrl && <ExternalLink href={game.steamUrl}>Game on Steam</ExternalLink>}
            {game.installUrl && <ExternalLink href={game.installUrl}>Install guide</ExternalLink>}
          </div>
        </div>
      </div>
    </li>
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
