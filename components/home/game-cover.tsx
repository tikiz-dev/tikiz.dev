import Image from "next/image";
import Link from "next/link";
import { T } from "@/components/i18n/t";
import { gameImageUrl, type Game } from "@/lib/games";
import type { ModEntry } from "@/lib/mods-data";

/**
 * Bild eines Spiels: das Steam-Titelbild ganz (mit Logo, nicht zugeschnitten), sonst das erste Mod-Bild in 16:9.
 * `compact`: nur das Bild, ohne Link und Bildnachweis (für Zeilen, die selbst ein Link sind).
 */
export function GameCover({
  game,
  mods,
  href,
  compact = false,
}: {
  game: Game;
  mods: ModEntry[];
  href?: string;
  compact?: boolean;
}) {
  const steam = gameImageUrl(game);
  const modImage = mods.find((m) => m.imageUrl)?.imageUrl ?? null;
  const src = steam ?? modImage;
  if (!src) return compact ? <span aria-hidden /> : null;

  const image = (
    <Image
      src={src}
      alt=""
      width={steam ? 460 : 960}
      height={steam ? 215 : 540}
      loading="lazy"
      sizes={compact ? "(min-width: 640px) 160px, 96px" : "(min-width: 768px) 280px, 320px"}
      className={steam ? "h-auto w-full rounded-[4px]" : "aspect-video h-auto w-full rounded-[4px] object-cover"}
    />
  );

  if (compact) return image;

  return (
    <figure className="max-w-[320px]">
      {href ? (
        <Link href={href} tabIndex={-1} aria-hidden className="block">
          {image}
        </Link>
      ) : (
        image
      )}
      {steam && (
        <figcaption className="mt-1.5 text-xs text-[color:var(--color-text-subtle)]">
          <T en="Image: Steam" de="Bild: Steam" />
        </figcaption>
      )}
    </figure>
  );
}
