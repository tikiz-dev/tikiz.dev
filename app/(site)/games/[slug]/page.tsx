import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { T } from "@/components/i18n/t";
import { ExternalLink } from "@/components/home/external-link";
import { GameCover } from "@/components/home/game-cover";
import { GameMeta } from "@/components/home/game-meta";
import { ModRow } from "@/components/home/mod-row";
import { getGames } from "@/lib/games";
import { getMods } from "@/lib/mods-data";

// Spiele und Mods kommen aus tikiz-dev/tikiz-mods-site und werden stündlich neu eingelesen.
export const revalidate = 3600;

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams(): Promise<{ slug: string }[]> {
  return (await getGames()).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const game = (await getGames()).find((g) => g.slug === slug);
  if (!game) return {};
  return {
    title: `${game.title} mods`,
    description: game.summary ?? `Free Tikiz mods for ${game.title}, on Nexus Mods as MematiX.`,
    alternates: { canonical: `/games/${game.slug}` },
  };
}

export default async function GamePage({ params }: Props) {
  const { slug } = await params;
  const [games, allMods] = await Promise.all([getGames(), getMods()]);
  const game = games.find((g) => g.slug === slug);
  if (!game) notFound();
  const mods = allMods.filter((m) => m.game === game.slug);

  return (
    <section className="pt-28 pb-10 sm:pt-32">
      <Container>
        <p className="text-sm">
          <Link href="/#games" className="text-[color:var(--color-text-muted)] hover:text-[color:var(--color-text)]">
            <T en="← All games" de="← Alle Spiele" />
          </Link>
        </p>
        <div className="mt-6 grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:items-start">
          <h1 className="display-1">{game.title}</h1>
          <GameCover game={game} mods={[]} />
        </div>
        <div className="mt-3">
          <GameMeta game={game} count={mods.length || game.modCount || 0} />
        </div>
        {game.summary && (
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-[color:var(--color-text-muted)]">
            <T en={game.summary} de={game.summaryDe ?? game.summary} />
          </p>
        )}
        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <ExternalLink href={game.nexusUrl}>
            <T en="All on Nexus" de="Alle auf Nexus" />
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

        {mods.length > 0 ? (
          <ul className="mt-10 divide-y divide-[color:var(--color-border)] border-y border-[color:var(--color-border)]">
            {mods.map((mod, i) => (
              <ModRow key={mod.slug} mod={mod} githubUrl={game.installUrl} eager={i < 3} />
            ))}
          </ul>
        ) : (
          <p className="mt-10 text-[color:var(--color-text-muted)]">
            <T
              en="The list of mods is not available right now. All of them are on Nexus."
              de="Die Liste der Mods ist gerade nicht erreichbar. Alle stehen auf Nexus."
            />
          </p>
        )}
      </Container>
    </section>
  );
}
