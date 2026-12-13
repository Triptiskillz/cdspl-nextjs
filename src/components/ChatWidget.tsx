"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { chatTopics, findReply, type ChatLink } from "@/lib/chat";
import { submitEnquiry } from "@/lib/actions";
import { siteConfig } from "@/lib/site";
import { Icon, icons } from "./Icon";

type Message = { id: number; from: "bot" | "user"; text: string; links?: ChatLink[] };

const welcome: Message = {
  id: 0,
  from: "bot",
  text: `Hi there! 👋 I'm the ${siteConfig.name} assistant. How can I help you today?`,
};

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([welcome]);
  const [typing, setTyping] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [input, setInput] = useState("");
  const [state, formAction, pending] = useActionState(submitEnquiry, null);
  const listRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextId = useRef(1);

  // Keep the newest message in view.
  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, typing, showForm, state]);

  // Escape closes the panel.
  useEffect(() => {
    if (!open) return;
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  function ask(text: string) {
    const q = text.trim();
    if (!q || typing) return;
    setMessages((m) => [...m, { id: nextId.current++, from: "user", text: q }]);
    setInput("");
    setTyping(true);
    const { reply, links, handoff } = findReply(q);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { id: nextId.current++, from: "bot", text: reply, links }]);
      if (handoff) setShowForm(true);
    }, 650);
  }

  const lastQuestion = [...messages].reverse().find((m) => m.from === "user")?.text ?? "";

  return (
    <div className="fixed right-4 bottom-4 z-40 sm:right-6 sm:bottom-6">
      {open && (
        <section
          id="chat-panel"
          aria-label="Chat with us"
          className="animate-in absolute right-0 bottom-20 flex h-[min(560px,calc(100dvh-7rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-2xl shadow-black/20 sm:w-96"
        >
          {/* Header */}
          <header className="relative flex items-center gap-3 overflow-hidden bg-zinc-950 px-5 py-4 text-white">
            <div aria-hidden className="absolute -top-10 -right-10 size-32 rounded-full bg-primary-600/40 blur-2xl" />
            <span className="relative grid size-10 place-items-center rounded-full bg-primary-600 font-logo text-lg">M</span>
            <div className="relative min-w-0 flex-1">
              <p className="font-semibold">{siteConfig.name} Assistant</p>
              <p className="flex items-center gap-1.5 text-xs text-zinc-400">
                <span className="size-2 rounded-full bg-emerald-400" /> Typically replies instantly
              </p>
            </div>
            <a
              href={`tel:${siteConfig.phoneHref}`}
              aria-label={`Call ${siteConfig.phone}`}
              className="relative grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <Icon path={icons.phone} className="size-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="relative grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/20"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </header>

          {/* Messages */}
          <div ref={listRef} className="flex-1 space-y-3 overflow-y-auto bg-zinc-50 px-4 py-5" aria-live="polite">
            {messages.map((m) => (
              <div key={m.id} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                    m.from === "user"
                      ? "rounded-br-md bg-primary-600 text-white"
                      : "rounded-bl-md border border-zinc-200 bg-white text-zinc-800 shadow-sm"
                  }`}
                >
                  {m.text}
                  {m.links && (
                    <div className="mt-2 flex flex-wrap gap-2">
                      {m.links.map((l) => (
                        <Link
                          key={l.href}
                          href={l.href}
                          onClick={() => setOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-semibold text-primary-700 transition hover:bg-primary-100"
                        >
                          {l.label} →
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {typing && (
              <div className="flex">
                <div className="flex gap-1 rounded-2xl rounded-bl-md border border-zinc-200 bg-white px-4 py-3 shadow-sm" aria-label="Typing">
                  {[0, 150, 300].map((d) => (
                    <span key={d} className="size-2 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: `${d}ms` }} />
                  ))}
                </div>
              </div>
            )}

            {/* Lead capture */}
            {showForm &&
              (state?.ok ? (
                <p className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                  ✓ {state.message}
                </p>
              ) : (
                <form action={formAction} className="space-y-2 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm">
                  <p className="text-sm font-semibold text-zinc-900">Talk to a counsellor</p>
                  <input type="hidden" name="type" value="chat" />
                  <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                  <input type="hidden" name="message" value={lastQuestion || "Requested a callback via chat"} />
                  <input name="name" required placeholder="Your name" autoComplete="name" className="chat-field" />
                  <input name="email" type="email" required placeholder="Email address" autoComplete="email" className="chat-field" />
                  <input name="phone" type="tel" placeholder="Phone (optional)" autoComplete="tel" className="chat-field" />
                  {state && !state.ok && <p className="text-xs text-primary-700">{state.message}</p>}
                  <button type="submit" disabled={pending} className="btn-primary w-full justify-center py-2.5 text-sm">
                    {pending ? "Sending…" : "Request a callback"}
                  </button>
                </form>
              ))}
          </div>

          {/* Quick replies */}
          <div className="flex gap-2 overflow-x-auto border-t border-zinc-200 bg-white px-4 py-2.5 [scrollbar-width:none]">
            {chatTopics.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => ask(t.label)}
                className="shrink-0 rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 transition hover:border-primary-600 hover:text-primary-700"
              >
                {t.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => ask("Talk to a counsellor")}
              className="shrink-0 rounded-full bg-primary-50 px-3 py-1.5 text-xs font-semibold text-primary-700 transition hover:bg-primary-100"
            >
              Talk to a counsellor
            </button>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
            className="flex items-center gap-2 border-t border-zinc-200 bg-white p-3"
          >
            <input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question…"
              aria-label="Your message"
              className="min-w-0 flex-1 rounded-full bg-zinc-100 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary-600/40"
            />
            <button
              type="submit"
              disabled={!input.trim() || typing}
              aria-label="Send"
              className="grid size-10 shrink-0 place-items-center rounded-full bg-primary-600 text-white transition hover:bg-primary-700 disabled:opacity-40"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7Z" />
              </svg>
            </button>
          </form>
        </section>
      )}

      {/* Launcher */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="chat-panel"
        aria-label={open ? "Close chat" : "Chat with us"}
        className="group relative grid size-16 place-items-center rounded-full bg-primary-600 text-white shadow-lg ring-4 ring-white shadow-primary-600/40 transition hover:scale-105 hover:bg-primary-700"
      >
        {!open && <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-primary-600/40 [animation-duration:2.5s]" />}
        {!open && (
          <span className="absolute -top-1 -right-1 grid size-5 place-items-center rounded-full bg-zinc-950 text-[10px] font-bold ring-2 ring-white">1</span>
        )}
        {open ? (
          <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        ) : (
          <Icon path={icons.chat} className="relative size-7" />
        )}
      </button>
    </div>
  );
}
