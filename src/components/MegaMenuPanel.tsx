"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { NavGroup } from "@/lib/nav";

/**
 * Split mega menu: categories on the left, the hovered category's course cards on the right.
 * Hovering, focusing or clicking a category switches the right-hand panel, so users can scan
 * every programme without leaving the menu.
 */
export function MegaMenuPanel({ groups }: { groups: NavGroup[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const active = groups[activeIndex];

  return (
    <div className="grid grid-cols-[15rem_1fr] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
      {/* Category rail */}
      <div className="flex flex-col border-r border-slate-100 bg-slate-50/80 p-3">
        <p className="px-3 pt-1 pb-2 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
          Browse by programme
        </p>
        <ul
          role="tablist"
          aria-orientation="vertical"
          aria-label="Programme categories"
          className="space-y-0.5"
        >
          {groups.map((g, i) => {
            const selected = i === activeIndex;
            return (
              <li key={g.href} role="presentation">
                <button
                  type="button"
                  role="tab"
                  id={`mm-tab-${i}`}
                  aria-selected={selected}
                  aria-controls="mm-panel"
                  onMouseEnter={() => setActiveIndex(i)}
                  onFocus={() => setActiveIndex(i)}
                  onClick={() => setActiveIndex(i)}
                  className={`group/cat flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition ${
                    selected
                      ? "bg-white text-primary-700 shadow-sm ring-1 ring-slate-200"
                      : "text-slate-700 hover:bg-white/70"
                  }`}
                >
                  {g.image && (
                    <span className="relative size-9 shrink-0 overflow-hidden rounded-lg">
                      <Image
                        src={g.image.src}
                        alt=""
                        fill
                        sizes="36px"
                        className="object-cover"
                      />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold">
                      {g.label}
                    </span>
                    <span className="block text-[11px] text-slate-500">
                      {g.count} {g.count === 1 ? "programme" : "programmes"}
                    </span>
                  </span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    className={`size-3.5 shrink-0 transition ${selected ? "translate-x-0 opacity-100" : "-translate-x-1 opacity-0"}`}
                    aria-hidden="true"
                  >
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Course cards for the active category */}
      <div
        id="mm-panel"
        role="tabpanel"
        aria-labelledby={`mm-tab-${activeIndex}`}
        className="flex flex-col p-6"
      >
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3 className="text-xl font-bold text-secondary">
              Explore <span className="text-primary-600">{active.label}</span>
            </h3>
            {active.description && (
              <p className="mt-1 line-clamp-1 max-w-xl text-sm text-slate-500">
                {active.description}
              </p>
            )}
          </div>
        </div>

        <div
          key={active.href}
          className="mt-5 grid grid-cols-3 gap-3 [animation:fade-in_.25s_ease-out]"
        >
          {active.courses?.map((c) => (
            <div
              key={c.href}
              className="group/card flex flex-col rounded-xl border border-slate-200 p-4 transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-900/5"
            >
              <h4 className="line-clamp-2 text-sm leading-snug font-semibold text-secondary">
                {c.label}
              </h4>
              <dl className="mt-3 space-y-1.5 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <dt className="sr-only">Duration</dt>
                  <MetaIcon d="M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" />
                  <dd>
                    {c.duration} · {c.mode}
                  </dd>
                </div>
                <div className="flex items-start gap-2">
                  <dt className="sr-only">Eligibility</dt>
                  <MetaIcon d="M22 10 12 5 2 10l10 5 10-5ZM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5" />
                  <dd className="line-clamp-1">{c.eligibility}</dd>
                </div>
              </dl>
              <Link
                href={c.href}
                className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-semibold text-primary-700"
              >
                <span className="grid size-6 place-items-center rounded-full bg-primary-50 transition group-hover/card:bg-primary-600 group-hover/card:text-white">
                  →
                </span>
                View details
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MetaIcon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-px size-3.5 shrink-0 text-primary-500"
      aria-hidden="true"
    >
      <path d={d} />
    </svg>
  );
}
