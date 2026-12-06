import { T } from "@/components/i18n/t";
import type { Game } from "@/lib/games";

/** „14 mods. Needs BepInEx 5.“ als normaler Satz. */
export function GameMeta({ game, count }: { game: Game; count: number }) {
  return (
    <p className="text-sm text-[color:var(--color-text-muted)]">
      {count > 0 && (
        <T
          en={`${count} ${count === 1 ? "mod" : "mods"}. `}
          de={`${count} ${count === 1 ? "Mod" : "Mods"}. `}
        />
      )}
      {game.requires && (
        <T en={`Needs ${game.requires}.`} de={`Braucht ${game.requires}.`} />
      )}
    </p>
  );
}
