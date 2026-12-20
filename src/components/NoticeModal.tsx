"use client";

import { useEffect, useRef } from "react";
import { notice } from "@/lib/notice";
import { Icon, icons } from "./Icon";

/**
 * Statutory notice pop-up: opens every time the website is opened or reloaded; "I Understand & Proceed" (or ×, or Esc)
 * closes it. Moving between pages inside the site doesn't re-open it (the layout stays mounted).
 * Uses the native <dialog>, so focus stays inside it and the page behind can't be used until it is closed.
 * Text lives in src/lib/notice.ts.
 */
export function NoticeModal() {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (!d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    const onClose = () => {
      document.documentElement.style.overflow = "";
    };
    d.addEventListener("close", onClose);
    return () => d.removeEventListener("close", onClose);
  }, []);

  const close = () => ref.current?.close();

  return (
    <dialog
      ref={ref}
      aria-labelledby="notice-title"
      aria-describedby="notice-intro"
      className="m-auto max-h-[calc(100svh-1rem)] w-[min(38rem,calc(100vw-1rem))] overflow-hidden rounded-2xl bg-white p-0 text-slate-900 shadow-[0_30px_80px_-20px_rgb(0_0_0/0.45)] ring-1 ring-black/5 backdrop:bg-slate-950/55 backdrop:backdrop-blur-[6px] open:flex open:flex-col open:[animation:notice-in_.35s_cubic-bezier(.22,1,.36,1)]"
    >
      {/* Accent bar */}
      <div aria-hidden="true" className="h-1 shrink-0 bg-gradient-to-r from-primary-700 via-primary-500 to-orange-400" />

      {/* Header */}
      <div className="relative shrink-0 px-4 pt-4 sm:px-6 sm:pt-5">
        <button
          type="button"
          onClick={close}
          aria-label="Close notice"
          className="absolute top-3 right-3 grid size-8 place-items-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
          </svg>
        </button>

        <div className="flex items-center gap-3 pr-9">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-600 to-primary-800 text-white shadow-lg shadow-primary-900/25">
            <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" strokeLinejoin="round" />
              <path d="m9 12 2 2 4-4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div className="min-w-0">
            <p className="text-[0.65rem] font-bold tracking-[0.14em] text-primary-600 uppercase">{notice.eyebrow}</p>
            <h2 id="notice-title" className="text-lg leading-tight font-bold tracking-tight text-secondary sm:text-xl">
              {notice.title}
            </h2>
          </div>
        </div>

        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={notice.badge}>
          {notice.acts.map((a) => (
            <li
              key={a}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary-100 bg-primary-50 px-2.5 py-0.5 text-[0.7rem] font-semibold text-primary-700"
            >
              <span className="size-1.5 rounded-full bg-primary-500" aria-hidden="true" />
              {a}
            </li>
          ))}
        </ul>

        <p id="notice-intro" className="mt-2 text-[0.8rem] leading-5 text-slate-600">
          {notice.intro}
        </p>
      </div>

      {/* Points — compact so all of them fit; scrolls only on very small screens */}
      <div className="relative flex min-h-0 flex-1 flex-col">
        <ol className="min-h-0 flex-1 space-y-1.5 overflow-y-auto overscroll-contain px-4 pt-3 pb-3 sm:px-6">
          {notice.points.map((p, i) => (
            <li
              key={p.title}
              className="group flex gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 px-3 py-2 transition hover:border-primary-200 hover:bg-white"
            >
              <span className="relative mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg bg-white text-primary-600 shadow-sm ring-1 ring-slate-200 transition group-hover:ring-primary-200">
                <Icon path={icons[p.icon as keyof typeof icons]} className="size-4" />
                <span className="absolute -top-1.5 -right-1.5 grid size-4 place-items-center rounded-full bg-primary-600 text-[0.55rem] font-bold text-white ring-2 ring-white">
                  {i + 1}
                </span>
              </span>
              <div className="min-w-0">
                <h3 className="text-[0.8rem] leading-5 font-semibold text-secondary">{p.title}</h3>
                <p className="text-[0.72rem] leading-[1.1rem] text-slate-600">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Footer */}
      <div className="flex shrink-0 flex-col gap-2 border-t border-slate-100 bg-white px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="flex items-center gap-1.5 text-[0.7rem] leading-4 text-slate-500">
          <Icon path={icons.check} className="size-3.5 shrink-0 text-primary-600" />
          {notice.footnote}
        </p>
        <button
          type="button"
          onClick={close}
          autoFocus
          className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary-600 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-primary-900/25 transition hover:bg-primary-700 focus-visible:ring-4 focus-visible:ring-primary-200 focus-visible:outline-none"
        >
          {notice.button}
          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </dialog>
  );
}
