import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { T } from "@/components/i18n/t";
import { ExternalLink } from "@/components/home/external-link";
import { GameMeta } from "@/components/home/game-meta";
import { SuggestForm } from "@/components/home/suggest-form";
import { getGames, totalMods, type Game } from "@/lib/games";
import { getMods, modsByGame, type ModEntry } from "@/lib/mods-data";
import { NEXUS_PROFILE } from "@/lib/nexus";

// Spiele und Mods kommen aus tikiz-dev/tikiz-mods-site und werden stündlich neu eingelesen.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: { absolute: "Tikiz · Mods for PC games" },
  description:
    "Free mods by Tikiz for PC games, in English and German. All mods are on Nexus Mods as MematiX.",
  alternates: { canonical: "/" },
};

export default async function Home() {
  const [games, mods] = await Promise.all([getGames(), getMods()]);
  const byGame = modsByGame(mods);
  const modCount = mods.length || totalMods(games);
  const titles = games.map((g) => g.title);
  const gameList = [titles.slice(0, -1).join(", "), titles.at(-1)].filter(Boolean);

  return (
    <>
      <section className="pt-32 pb-14 sm:pt-40">
        <Container>
          <h1 className="display-1 max-w-4xl">
            <T
              en={`Small mods for ${gameList.join(" and ")}.`}
              de={`Kleine Mods für ${gameList.join(" und ")}.`}
            />
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[color:var(--color-text-muted)]">
            <T
              en={`Each mod does one thing. Install the ones you want and leave out the rest. Every mod has English and German text. ${modCount} mods so far, all free, all on Nexus Mods.`}
              de={`Jede Mod macht genau eine Sache. Nimm die, die du willst, den Rest lässt du weg. Jede Mod hat englische und deutsche Texte. Bisher ${modCount} Mods, alle kostenlos, alle auf Nexus Mods.`}
            />
          </p>
          <p className="mt-6">
            <ExternalLink href={`${NEXUS_PROFILE}/mods`}>
              <T en="All mods on Nexus" de="Alle Mods auf Nexus" />
            </ExternalLink>
          </p>
        </Container>
      </section>

      <section id="games" aria-labelledby="games-title" className="scroll-mt-20 py-16 sm:py-24">
        <Container>
          <h2 id="games-title" className="text-2xl font-semibold">
            <T en="The games" de="Die Spiele" />
          </h2>
          <ul className="mt-6 divide-y divide-[color:var(--color-border)] border-y border-[color:var(--color-border)]">
            {games.map((game) => (
              <GameRow key={game.slug} game={game} mods={byGame.get(game.slug) ?? []} />
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="bugs-title" className="py-12">
        <Container>
          <div className="max-w-2xl border-l-2 border-[color:var(--color-brand-400)] pl-6">
            <h2 id="bugs-title" className="text-2xl font-semibold">
              <T
                en="Found a bug? Report it from inside the game."
                de="Fehler gefunden? Melde ihn direkt im Spiel."
              />
            </h2>
            <p className="mt-4 leading-relaxed text-[color:var(--color-text-muted)]">
              <T
                en={
                  <>
                    In the PC Store Together mods, open{" "}
                    <strong className="text-[color:var(--color-text)]">
                      Settings › Tikiz-Mods › Report a problem
                    </strong>{" "}
                    and pick the mod. The mod sends me a bug report, shows you a short code and opens
                    its Nexus page. The code is already in your clipboard. Paste it into your
                    comment, then I know which report is yours.
                  </>
                }
                de={
                  <>
                    Öffne in den PC-Store-Together-Mods{" "}
                    <strong className="text-[color:var(--color-text)]">
                      Settings › Tikiz-Mods › Report a problem
                    </strong>{" "}
                    und wähl die Mod. Die Mod schickt mir einen Fehlerbericht, zeigt dir einen kurzen
                    Code und öffnet ihre Nexus-Seite. Der Code liegt schon in deiner Zwischenablage.
                    Füg ihn in deinen Kommentar ein, dann weiß ich, welcher Bericht deiner ist.
                  </>
                }
              />
            </p>
            <p className="mt-3 text-sm text-[color:var(--color-text-subtle)]">
              <T
                en="TCG Card Shop Simulator and Schedule I: please leave a comment on the mod's Nexus page."
                de="TCG Card Shop Simulator und Schedule I: Schreib bitte einen Kommentar auf die Nexus-Seite der Mod."
              />
            </p>
            <p className="mt-3 text-sm text-[color:var(--color-text-muted)]">
              <T
                en="The mod only sends something when you click. I delete every report after 90 days."
                de="Die Mod sendet nur, wenn du klickst. Jeden Bericht lösche ich nach 90 Tagen."
              />{" "}
              <Link href="/berichte" className="text-[color:var(--color-brand-300)] underline underline-offset-4">
                <T en="What a report contains" de="Was ein Bericht enthält" />
              </Link>
            </p>
          </div>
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
    </>
  );
}

function GameRow({ game, mods }: { game: Game; mods: ModEntry[] }) {
  const count = mods.length || game.modCount || 0;
  const cover = mods.find((m) => m.imageUrl);
  return (
    <li id={game.slug} className="grid scroll-mt-20 gap-6 py-10 md:grid-cols-[minmax(0,200px)_minmax(0,1fr)] md:gap-8">
      {cover?.imageUrl ? (
        <Link
          href={`/games/${game.slug}`}
          tabIndex={-1}
          aria-hidden
          className="block max-w-[240px] overflow-hidden rounded-[6px] md:max-w-none"
        >
          <Image
            src={cover.imageUrl}
            alt=""
            width={960}
            height={540}
            unoptimized
            loading="lazy"
            className="aspect-video h-auto w-full object-cover"
          />
        </Link>
      ) : (
        <div aria-hidden className="hidden md:block" />
      )}
      <div>
        <h3 className="display-3">
          {mods.length > 0 ? (
            <Link href={`/games/${game.slug}`} className="hover:underline hover:underline-offset-4">
              {game.title}
            </Link>
          ) : (
            game.title
          )}
        </h3>
        <div className="mt-2">
          <GameMeta game={game} count={count} />
        </div>
        {game.summary && (
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-[color:var(--color-text-muted)]">
            <T en={game.summary} de={game.summaryDe ?? game.summary} />
          </p>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
          {mods.length > 0 && (
            <ButtonLink href={`/games/${game.slug}`} size="sm" withArrow>
              {count === 1 ? (
                <T en="See the mod" de="Zur Mod" />
              ) : (
                <T en={`See all ${count} mods`} de={`Alle ${count} Mods ansehen`} />
              )}
            </ButtonLink>
          )}
          <ExternalLink href={game.nexusUrl}>
            <T en="On Nexus" de="Auf Nexus" />
          </ExternalLink>
          {game.steamUrl && (
            <ExternalLink href={game.steamUrl}>
              <T en="Game on Steam" de="Spiel auf Steam" />
            </ExternalLink>
          )}
          {game.installUrl && (
            <ExternalLink href={game.installUrl}>
              <T en="GitHub and install guide" de="GitHub und Anleitung" />
            </ExternalLink>
          )}
        </div>
      </div>
    </li>
  );
}
