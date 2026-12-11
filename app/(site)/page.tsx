import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { T } from "@/components/i18n/t";
import { AppCard } from "@/components/home/app-card";
import { ContactForm } from "@/components/home/contact-form";
import { ExternalLink } from "@/components/home/external-link";
import { GameCover } from "@/components/home/game-cover";
import { SuggestForm } from "@/components/home/suggest-form";
import { APPS } from "@/lib/apps";
import { getGames, totalMods, type Game } from "@/lib/games";
import { getMods, modsByGame, type ModEntry } from "@/lib/mods-data";
import { NEXUS_PROFILE } from "@/lib/nexus";

// Spiele und Mods kommen aus tikiz-dev/tikiz-mods-site und werden stündlich neu eingelesen.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Tikiz · Mods and apps" },
  description:
    "Small mods for PC games and my own apps. All mods are free on Nexus Mods as MematiX.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [games, mods] = await Promise.all([getGames(), getMods()]);
  const byGame = modsByGame(mods);
  const modCount = mods.length || totalMods(games);
  const gameCount = games.length;

  return (
    <>
      <section className="pt-32 pb-12 sm:pt-40">
        <Container>
          <h1 className="display-1 max-w-4xl">
            <T
              en="I build small mods for PC games and my own apps."
              de="Ich baue kleine Mods für PC-Spiele und eigene Apps."
            />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[color:var(--color-text-muted)]">
            <T
              en={`${modCount} mods for ${gameCount} ${gameCount === 1 ? "game" : "games"} so far, all free on Nexus Mods. Each mod does one thing, so you install only the ones you want.`}
              de={`Bisher ${modCount} Mods für ${gameCount} ${gameCount === 1 ? "Spiel" : "Spiele"}, alle kostenlos auf Nexus Mods. Jede Mod macht genau eine Sache, du nimmst nur die, die du willst.`}
            />
          </p>
        </Container>
      </section>

      <section id="mods" aria-labelledby="mods-title" className="scroll-mt-20 py-12 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h2 id="mods-title" className="text-2xl font-semibold">
              Mods
            </h2>
            <ExternalLink href={`${NEXUS_PROFILE}/mods`}>
              <T en="All mods on Nexus" de="Alle Mods auf Nexus" />
            </ExternalLink>
          </div>
          <ul className="mt-6 divide-y divide-[color:var(--color-border)] border-y border-[color:var(--color-border)]">
            {games.map((game) => (
              <GameRow key={game.slug} game={game} mods={byGame.get(game.slug) ?? []} />
            ))}
          </ul>
          <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-[color:var(--color-text-muted)]">
            <T
              en="Found a bug or have an idea? Tell me from inside the game."
              de="Fehler gefunden oder eine Idee? Sag es mir direkt im Spiel."
            />{" "}
            <Link href="/berichte" className="text-[color:var(--color-brand-300)] underline underline-offset-4">
              <T en="How it works" de="So geht's" />
            </Link>
          </p>
        </Container>
      </section>

      <section id="suggest" aria-labelledby="suggest-title" className="scroll-mt-20 py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
            <div>
              <h2 id="suggest-title" className="text-2xl font-semibold">
                <T en="Which game should I mod next?" de="Welches Spiel soll ich als Nächstes modden?" />
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-[color:var(--color-text-muted)]">
                <T
                  en="Tell me the game and what bugs you about it. I read every suggestion. I can't promise I'll build it."
                  de="Sag mir das Spiel und was dich daran stört. Ich lese jeden Vorschlag. Versprechen kann ich nichts."
                />
              </p>
            </div>
            <SuggestForm />
          </div>
        </Container>
      </section>

      <section id="apps" aria-labelledby="apps-title" className="scroll-mt-20 py-12 sm:py-16">
        <Container>
          <h2 id="apps-title" className="text-2xl font-semibold">
            Apps
          </h2>
          <ul className="mt-6 grid gap-5 md:grid-cols-2">
            {APPS.map((app) => (
              <AppCard key={app.slug} app={app} />
            ))}
          </ul>
        </Container>
      </section>


      <section id="kontakt" aria-labelledby="kontakt-title" className="scroll-mt-20 border-t border-[color:var(--color-border)] py-16 sm:py-20">
        <Container>
          <div className="grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
            <div>
              <h2 id="kontakt-title" className="text-2xl font-semibold">
                <T en="Contact" de="Kontakt" />
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-[color:var(--color-text-muted)]">
                <T
                  en="Got a question, a wish or an idea? Or did you build something yourself and want me to take a look? Write to me. I read every message. I can't promise anything."
                  de="Du hast eine Frage, einen Wunsch oder eine Idee? Oder hast du selbst etwas gebaut und willst, dass ich es mir ansehe? Schreib mir. Ich lese jede Nachricht. Versprechen kann ich nichts."
                />
              </p>
            </div>
            <ContactForm />
          </div>
        </Container>
      </section>
    </>
  );
}

function GameRow({ game, mods }: { game: Game; mods: ModEntry[] }) {
  const count = mods.length || game.modCount || 0;
  const href = `/games/${game.slug}`;
  return (
    <li id={game.slug} className="scroll-mt-20">
      <Link
        href={href}
        className="group grid grid-cols-[96px_minmax(0,1fr)_auto] items-center gap-4 py-5 sm:grid-cols-[160px_minmax(0,1fr)_auto] sm:gap-6"
      >
        <GameCover game={game} mods={mods} compact />
        <div className="min-w-0">
          <h3 className="text-lg font-semibold group-hover:underline group-hover:underline-offset-4 sm:text-xl">
            {game.title}
          </h3>
          {count > 0 && (
            <p className="mt-1 text-sm text-[color:var(--color-text-muted)]">
              <T
                en={`${count} ${count === 1 ? "mod" : "mods"}`}
                de={`${count} ${count === 1 ? "Mod" : "Mods"}`}
              />
            </p>
          )}
        </div>
        <ArrowRight
          aria-hidden
          className="size-5 text-[color:var(--color-text-subtle)] transition-transform group-hover:translate-x-0.5 group-hover:text-[color:var(--color-text)]"
        />
      </Link>
    </li>
  );
}
