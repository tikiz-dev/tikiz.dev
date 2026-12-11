"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/components/i18n/use-lang";
import { cn } from "@/lib/utils";

const TEXT = {
  en: {
    game: "Game",
    gameHint: "Required",
    steam: "Steam link",
    wish: "What should the mod do?",
    nexus: "Your Nexus name",
    optional: "optional",
    send: "Send suggestion",
    sending: "Sending…",
    thanks: "Thanks! Your suggestion has arrived.",
    codeLabel: "Your code:",
    codeHint: "Mention it in a Nexus comment if you want to follow up.",
    another: "Suggest another game",
    privacy: "I store your suggestion privately and delete it after 90 days.",
    privacyLink: "Details",
    errors: {
      game: "Please enter the name of the game.",
      steamUrl: "Please paste a link from store.steampowered.com/app/…, or leave it empty.",
      limit: "Too many suggestions today. Please try again tomorrow.",
      generic: "That did not work. Please try again later.",
    },
  },
  de: {
    game: "Spiel",
    gameHint: "Pflichtfeld",
    steam: "Steam-Link",
    wish: "Was soll die Mod können?",
    nexus: "Dein Nexus-Name",
    optional: "freiwillig",
    send: "Vorschlag senden",
    sending: "Wird gesendet…",
    thanks: "Danke! Dein Vorschlag ist angekommen.",
    codeLabel: "Dein Code:",
    codeHint: "Nenn ihn in einem Nexus-Kommentar, wenn du nachfragen willst.",
    another: "Noch ein Spiel vorschlagen",
    privacy: "Ich speichere deinen Vorschlag privat und lösche ihn nach 90 Tagen.",
    privacyLink: "Mehr dazu",
    errors: {
      game: "Bitte gib den Namen des Spiels ein.",
      steamUrl: "Bitte einen Link von store.steampowered.com/app/… einfügen oder leer lassen.",
      limit: "Heute kamen zu viele Vorschläge. Bitte versuch es morgen noch einmal.",
      generic: "Das hat nicht geklappt. Bitte versuch es später noch einmal.",
    },
  },
} as const;

type State =
  | { status: "idle" }
  | { status: "sending" }
  | { status: "done"; code: string }
  | { status: "error"; message: string };

export const FIELD =
  "mt-2 w-full rounded-[6px] border border-[color:var(--color-border-strong)] bg-[color:var(--color-surface-raised)] px-4 py-3 text-[15px] text-[color:var(--color-text)] " +
  "placeholder:text-[color:var(--color-text-subtle)] transition-colors focus:border-[color:var(--color-brand-400)] focus:outline-none";

export function SuggestForm() {
  const lang = useLang();
  const t = TEXT[lang];
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      const body = (await res.json().catch(() => ({}))) as { code?: string; field?: string };
      if (res.ok && body.code) {
        form.reset();
        setState({ status: "done", code: body.code });
        return;
      }
      const message =
        body.field === "game" ? t.errors.game
        : body.field === "steamUrl" ? t.errors.steamUrl
        : res.status === 429 ? t.errors.limit
        : t.errors.generic;
      setState({ status: "error", message });
    } catch {
      setState({ status: "error", message: t.errors.generic });
    }
  }

  if (state.status === "done") {
    return (
      <div role="status" className="border-l-2 border-[color:var(--color-brand-400)] py-2 pl-6">
        <p className="text-lg font-semibold text-[color:var(--color-text)]">{t.thanks}</p>
        <p className="mt-3 text-[color:var(--color-text-muted)]">
          {t.codeLabel}{" "}
          <code className="rounded-[4px] bg-[color:var(--color-surface-muted)] px-2 py-0.5 font-mono text-[color:var(--color-text)]">
            {state.code}
          </code>
        </p>
        <p className="mt-1 text-sm text-[color:var(--color-text-subtle)]">{t.codeHint}</p>
        <button
          type="button"
          onClick={() => setState({ status: "idle" })}
          className="mt-5 text-sm text-[color:var(--color-brand-300)] underline-offset-4 hover:underline"
        >
          {t.another}
        </button>
      </div>
    );
  }

  const sending = state.status === "sending";
  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <label className="block text-sm font-medium text-[color:var(--color-text)]">
        {t.game} <span className="font-normal text-[color:var(--color-text-subtle)]">· {t.gameHint}</span>
        <input name="game" required minLength={2} maxLength={80} autoComplete="off" className={FIELD} />
      </label>
      <label className="block text-sm font-medium text-[color:var(--color-text)]">
        {t.steam} <span className="font-normal text-[color:var(--color-text-subtle)]">· {t.optional}</span>
        <input
          name="steamUrl"
          type="url"
          inputMode="url"
          maxLength={200}
          placeholder="https://store.steampowered.com/app/…"
          className={FIELD}
        />
      </label>
      <label className="block text-sm font-medium text-[color:var(--color-text)]">
        {t.wish} <span className="font-normal text-[color:var(--color-text-subtle)]">· {t.optional}</span>
        <textarea name="wish" rows={4} maxLength={1000} className={cn(FIELD, "resize-y")} />
      </label>
      <label className="block text-sm font-medium text-[color:var(--color-text)]">
        {t.nexus} <span className="font-normal text-[color:var(--color-text-subtle)]">· {t.optional}</span>
        <input name="nexusName" maxLength={40} autoComplete="off" className={FIELD} />
      </label>
      {/* Unsichtbar für Menschen, Bots füllen es aus. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      {state.status === "error" && (
        <p role="alert" className="text-sm text-[color:var(--color-danger,#f87171)]">
          {state.message}
        </p>
      )}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="submit"
          disabled={sending}
          className="inline-flex h-11 items-center rounded-[6px] bg-[color:var(--color-brand-400)] px-5 text-[15px] font-medium text-[color:var(--color-canvas-950)] transition-colors hover:bg-[color:var(--color-brand-300)] disabled:opacity-60"
        >
          {sending ? t.sending : t.send}
        </button>
        <p className="text-xs text-[color:var(--color-text-subtle)]">
          {t.privacy}{" "}
          <Link href={lang === "de" ? "/berichte#vorschlaege-de" : "/berichte#vorschlaege"} className="underline underline-offset-4">
            {t.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
