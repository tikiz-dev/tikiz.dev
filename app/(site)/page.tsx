import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { T } from "@/components/i18n/t";
import { ExternalLink } from "@/components/home/external-link";
import { GameCover } from "@/components/home/game-cover";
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
              en={`Each mod does one thing. Install the ones you want and leave out the rest. The mods speak English and German, the PC Store mods also Spanish, depending on the game language. ${modCount} mods so far, all free, all on Nexus Mods.`}
              de={`Jede Mod macht genau eine Sache. Nimm die, die du willst, den Rest lässt du weg. Die Mods sprechen Englisch und Deutsch, die PC-Store-Mods auch Spanisch, je nach Sprache des Spiels. Bisher ${modCount} Mods, alle kostenlos, alle auf Nexus Mods.`}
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
                en="Found a bug or have an idea? Tell me from inside the game."
                de="Fehler gefunden oder eine Idee? Sag es mir direkt im Spiel."
              />
            </h2>
            <p className="mt-4 leading-relaxed text-[color:var(--color-text-muted)]">
              <T
                en={
                  <>
                    In the PC Store Together mods, open{" "}
                    <strong className="text-[color:var(--color-text)]">
                      Settings › Tikiz-Mods › Report a problem
                    </strong>
                    . Tick the mods that are affected and click “Next”. Then choose bug or
                    suggestion, write a title and a description and click “Send”. A name, for example
                    your Nexus name, is optional. The report goes to me together with the log, and you
                    see a short code. Mention it if you comment on Nexus, then I know which report is
                    yours.
                  </>
                }
                de={
                  <>
                    Öffne in den PC-Store-Together-Mods{" "}
                    <strong className="text-[color:var(--color-text)]">
                      Settings › Tikiz-Mods › Report a problem
                    </strong>
                    . Hak die betroffenen Mods an und klick auf „Next“. Dann wählst du Fehler oder
                    Vorschlag, schreibst Titel und Beschreibung und klickst auf „Send“. Einen Namen,
                    zum Beispiel deinen Nexus-Namen, gibst du nur an, wenn du willst. Der Bericht geht
                    samt Log an mich, und du siehst einen kurzen Code. Nenn ihn, wenn du auf Nexus
                    kommentierst, dann weiß ich, welcher Bericht deiner ist.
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
  return (
    <li id={game.slug} className="grid scroll-mt-20 gap-6 py-10 md:grid-cols-[minmax(0,280px)_minmax(0,1fr)] md:gap-8">
      <GameCover game={game} mods={mods} href={mods.length > 0 ? `/games/${game.slug}` : undefined} />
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
