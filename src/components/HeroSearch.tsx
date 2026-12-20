"use client";

import { useRouter } from "next/navigation";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Icon, icons } from "./Icon";

/** Headline word that cycles through `words`, fading up into place. Holds still for reduced-motion visitors. */
export function RotatingWord({ words, className = "" }: { words: string[]; className?: string }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 2200);
    return () => clearInterval(t);
  }, [words.length]);
  const widest = words.reduce((a, b) => (b.length > a.length ? b : a));
  return (
    <span className={`inline-grid ${className}`} aria-hidden="true">
      <span className="invisible col-start-1 row-start-1">{widest}</span>
      {words.map((w, n) => (
        <span
          key={w}
          className={`col-start-1 row-start-1 transition duration-500 ease-out ${
            n === i ? "translate-y-0 opacity-100 blur-0" : "translate-y-4 opacity-0 blur-sm"
          }`}
        >
          {w}
        </span>
      ))}
    </span>
  );
}

type Course = { title: string; href: string; category: string };

/** Pill search box with live programme suggestions (arrow keys + Enter, or click). */
export function CourseSearch({ courses, fallback }: { courses: Course[]; fallback: string }) {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const id = useId();
  const box = useRef<HTMLFormElement>(null);
  const router = useRouter();

  const typed = q.trim().toLowerCase();
  const matches = useMemo(
    () => (typed ? courses.filter((c) => `${c.title} ${c.category}`.toLowerCase().includes(typed)).slice(0, 5) : []),
    [typed, courses],
  );
  const show = open && typed.length > 0;

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const go = (href: string) => {
    setOpen(false);
    router.push(href);
  };

  return (
    <form
      ref={box}
      role="search"
      className="relative"
      onSubmit={(e) => {
        e.preventDefault();
        go(matches[active]?.href ?? fallback);
      }}
    >
      <div className="flex items-center gap-3 rounded-full border border-white/80 bg-white/95 py-2 pr-2 pl-5 shadow-2xl shadow-black/15 backdrop-blur transition focus-within:ring-4 focus-within:ring-primary-200">
        <Icon path={icons.search} className="size-5 shrink-0 text-primary-600" />
        <label htmlFor={`${id}-q`} className="sr-only">
          Search programmes
        </label>
        <input
          id={`${id}-q`}
          type="search"
          value={q}
          autoComplete="off"
          placeholder="Search a programme — MBA, B-Tech, Polytechnic…"
          role="combobox"
          aria-expanded={show}
          aria-controls={id}
          aria-activedescendant={show && matches[active] ? `${id}-${active}` : undefined}
          onChange={(e) => {
            setQ(e.target.value);
            setActive(0);
            setOpen(true);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActive((n) => Math.min(n + 1, matches.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActive((n) => Math.max(n - 1, 0));
            } else if (e.key === "Escape") setOpen(false);
          }}
          className="min-w-0 flex-1 bg-transparent py-2 text-base text-slate-900 placeholder:text-slate-500 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Search"
          className="grid size-11 shrink-0 place-items-center rounded-full bg-primary-600 text-white shadow-lg shadow-primary-900/30 transition hover:scale-105 hover:bg-primary-700"
        >
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Suggestions open upwards (the search sits near the bottom of the hero), only while typing */}
      {show && (
        <ul
          id={id}
          role="listbox"
          className="absolute inset-x-0 bottom-full z-30 mb-2 overflow-hidden rounded-2xl border border-slate-200 bg-white/95 py-1.5 text-left shadow-2xl shadow-slate-900/20 backdrop-blur [animation:fade-in_.15s_ease-out]"
        >
          {matches.length === 0 ? (
            <li className="px-5 py-2.5 text-sm text-slate-500">No programme matches “{q}” — press Enter to see all programmes.</li>
          ) : (
            matches.map((c, n) => (
              <li
                key={c.href}
                id={`${id}-${n}`}
                role="option"
                aria-selected={n === active}
                onMouseEnter={() => setActive(n)}
                onMouseDown={(e) => {
                  e.preventDefault();
                  go(c.href);
                }}
                className={`flex cursor-pointer items-center justify-between gap-3 px-5 py-2 text-sm ${n === active ? "bg-primary-50" : ""}`}
              >
                <span className="font-medium text-secondary">{c.title}</span>
                <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-600">
                  {c.category}
                </span>
              </li>
            ))
          )}
        </ul>
      )}
    </form>
  );
}
