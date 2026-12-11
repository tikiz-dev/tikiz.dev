"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { useLang } from "@/components/i18n/use-lang";
import { FIELD } from "@/components/home/suggest-form";
import { CONTACT_TOPICS, type ContactTopic } from "@/lib/contact/topics";
import { cn } from "@/lib/utils";

const TEXT = {
  en: {
    email: "Your email",
    emailHint: "for my reply",
    message: "Message",
    name: "Your name",
    topic: "What is it about?",
    topicNone: "Please choose",
    optional: "optional",
    send: "Send message",
    sending: "Sending…",
    thanks: "Thanks! Your message has arrived.",
    another: "Write another message",
    privacy: "I store your message privately and delete it after 90 days.",
    privacyLink: "Details",
    topics: {
      question: "A question",
      idea: "A wish or an idea",
      software: "Take a look at my software",
      other: "Something else",
    } satisfies Record<ContactTopic, string>,
    errors: {
      email: "Please enter a valid email address.",
      message: "Please write a message.",
      limit: "Too many messages today. Please try again tomorrow.",
      generic: "That did not work. Please try again later.",
    },
  },
  de: {
    email: "Deine E-Mail-Adresse",
    emailHint: "für meine Antwort",
    message: "Nachricht",
    name: "Dein Name",
    topic: "Worum geht es?",
    topicNone: "Bitte wählen",
    optional: "freiwillig",
    send: "Nachricht senden",
    sending: "Wird gesendet…",
    thanks: "Danke! Deine Nachricht ist angekommen.",
    another: "Noch eine Nachricht schreiben",
    privacy: "Ich speichere deine Nachricht privat und lösche sie nach 90 Tagen.",
    privacyLink: "Mehr dazu",
    topics: {
      question: "Eine Frage",
      idea: "Ein Wunsch oder eine Idee",
      software: "Schau dir meine Software an",
      other: "Etwas anderes",
    } satisfies Record<ContactTopic, string>,
    errors: {
      email: "Bitte gib eine gültige E-Mail-Adresse ein.",
      message: "Bitte schreib eine Nachricht.",
      limit: "Heute kamen zu viele Nachrichten. Bitte versuch es morgen noch einmal.",
      generic: "Das hat nicht geklappt. Bitte versuch es später noch einmal.",
    },
  },
} as const;

type State = { status: "idle" } | { status: "sending" } | { status: "done" } | { status: "error"; message: string };

const LABEL = "block text-sm font-medium text-[color:var(--color-text)]";
const HINT = "font-normal text-[color:var(--color-text-subtle)]";

export function ContactForm() {
  const lang = useLang();
  const t = TEXT[lang];
  const [state, setState] = useState<State>({ status: "idle" });

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState({ status: "sending" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, lang }),
      });
      const body = (await res.json().catch(() => ({}))) as { code?: string; field?: string };
      if (res.ok && body.code) {
        form.reset();
        setState({ status: "done" });
        return;
      }
      const message =
        body.field === "email" ? t.errors.email
        : body.field === "message" ? t.errors.message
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
      <label className={LABEL}>
        {t.email} <span className={HINT}>· {t.emailHint}</span>
        <input name="email" type="email" required maxLength={200} autoComplete="email" className={FIELD} />
      </label>
      <label className={LABEL}>
        {t.message}
        <textarea name="message" required rows={5} minLength={2} maxLength={3000} className={cn(FIELD, "resize-y")} />
      </label>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className={LABEL}>
          {t.name} <span className={HINT}>· {t.optional}</span>
          <input name="name" maxLength={80} autoComplete="name" className={FIELD} />
        </label>
        <label className={LABEL}>
          {t.topic} <span className={HINT}>· {t.optional}</span>
          <select name="topic" defaultValue="" className={cn(FIELD, "h-[50px]")}>
            <option value="">{t.topicNone}</option>
            {CONTACT_TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {t.topics[topic]}
              </option>
            ))}
          </select>
        </label>
      </div>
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
          <Link href="/datenschutz#kontaktformular" className="underline underline-offset-4">
            {t.privacyLink}
          </Link>
        </p>
      </div>
    </form>
  );
}
