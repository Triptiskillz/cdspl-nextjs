"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";

export type BrowserCourse = {
  href: string;
  title: string;
  summary: string;
  level: string;
  duration: string;
  mode: string;
  eligibility: string;
  fee?: string;
};

export type BrowserCategory = {
  slug: string;
  title: string;
  description: string;
  href: string;
  image?: { src: string; alt: string };
  /** e.g. "₹45,000 / year" */
  feeFrom?: string;
  durations: string;
  courses: BrowserCourse[];
};

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

/**
 * Programme browser for /wilp-program, laid out like the header's mega menu:
 * categories on the left, the chosen category's programmes on the right.
 * Every panel is rendered (inactive ones are `hidden`) so all programmes stay in the HTML,
 * and a URL hash (#mba) opens that category. Clicks don't write the hash: in Next.js a history
 * update counts as a navigation and would replay the page transition.
 * Showing a panel replays its entrance animations (.pb-* in globals.css).
 */
export function ProgramBrowser({ categories }: { categories: BrowserCategory[] }) {
  const [active, setActive] = useState(categories[0].slug);
  const listRef = useRef<HTMLUListElement>(null);
  const [indicator, setIndicator] = useState<{ top: number; height: number } | null>(null);

  // Open the category named in the URL hash, now and whenever the hash changes.
  useEffect(() => {
    const fromHash = () => {
      const slug = decodeURIComponent(location.hash.slice(1));
      if (categories.some((c) => c.slug === slug)) setActive(slug);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [categories]);

  // Slide the highlight behind the active category (desktop rail); keep the active pill in view (mobile row).
  useLayoutEffect(() => {
    const list = listRef.current;
    // Measure the <li>: the button's own offsetTop is relative to its (positioned) <li>.
    const btn = list?.querySelector<HTMLElement>(`[data-slug="${active}"]`)?.parentElement;
    if (!list || !btn) return;
    const measure = () => setIndicator({ top: btn.offsetTop, height: btn.offsetHeight });
    measure();
    if (list.scrollWidth > list.clientWidth) {
      list.scrollTo({ left: btn.offsetLeft - (list.clientWidth - btn.offsetWidth) / 2, behavior: "smooth" });
    }
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [active]);


  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
      {/* Category rail — vertical on desktop, scrollable pills on mobile */}
      <div className="sticky-under-header sticky top-14 z-20 -mx-4 bg-white/90 px-4 py-2 backdrop-blur-lg sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:self-start lg:rounded-3xl lg:border lg:border-slate-200/80 lg:bg-white lg:p-3 lg:shadow-xl lg:shadow-slate-900/5">
        <p className="hidden px-3 pt-2 pb-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase lg:block">Browse by programme</p>
        <ul
          ref={listRef}
          role="tablist"
          aria-label="Programme categories"
          className="relative flex gap-2 overflow-x-auto [scrollbar-width:none] lg:flex-col lg:gap-1 lg:overflow-visible"
        >
          {/* Sliding highlight (desktop) */}
          {indicator && (
            <li
              role="presentation"
              aria-hidden="true"
              style={{ transform: `translateY(${indicator.top}px)`, height: indicator.height }}
              className="pointer-events-none absolute inset-x-0 top-0 hidden rounded-2xl bg-gradient-to-r from-primary-50 to-orange-50 ring-1 ring-primary-100 transition-[transform,height] duration-500 ease-[cubic-bezier(.22,1,.36,1)] lg:block"
            >
              <span className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-gradient-to-b from-primary-600 to-orange-400" />
            </li>
          )}

          {categories.map((c) => {
            const selected = c.slug === active;
            return (
              <li key={c.slug} role="presentation" className="relative shrink-0">
                <button
                  type="button"
                  role="tab"
                  id={`tab-${c.slug}`}
                  data-slug={c.slug}
                  aria-selected={selected}
                  aria-controls={`panel-${c.slug}`}
                  onClick={() => setActive(c.slug)}
                  className={`group flex w-full items-center gap-3 rounded-full border px-3.5 py-1.5 text-left transition duration-300 lg:rounded-2xl lg:border-0 lg:px-3 lg:py-2.5 ${
                    selected
                      ? "border-primary-600 bg-primary-600 text-white shadow-lg shadow-primary-900/20 lg:bg-transparent lg:text-primary-700 lg:shadow-none"
                      : "border-slate-200 bg-white text-slate-700 hover:border-primary-300 lg:bg-transparent lg:hover:translate-x-1 lg:hover:text-primary-700"
                  }`}
                >
                  {c.image && (
                    <span
                      className={`relative hidden size-11 shrink-0 overflow-hidden rounded-xl transition duration-500 lg:block ${
                        selected ? "shadow-md ring-2 ring-white" : "grayscale-[40%] group-hover:grayscale-0"
                      }`}
                    >
                      <Image
                        src={c.image.src}
                        alt=""
                        fill
                        sizes="44px"
                        className={`object-cover transition duration-500 ${selected ? "scale-110" : "group-hover:scale-110"}`}
                      />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold whitespace-nowrap">{c.title}</span>
                    <span className="hidden text-xs text-slate-500 lg:block">
                      {c.courses.length} {c.courses.length === 1 ? "programme" : "programmes"}
                    </span>
                  </span>
                  <span
                    className={`rounded-full px-2 text-xs transition lg:hidden ${selected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"}`}
                  >
                    {c.courses.length}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`hidden size-7 shrink-0 place-items-center rounded-full transition duration-300 lg:grid ${
                      selected ? "bg-primary-600 text-white" : "-translate-x-2 text-slate-400 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                    }`}
                  >
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="size-3.5">
                      <path d="M9 6l6 6-6 6" />
                    </svg>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* One panel per category */}
      <div>
        {categories.map((c) => (
          <section key={c.slug} id={`panel-${c.slug}`} role="tabpanel" aria-labelledby={`tab-${c.slug}`} hidden={c.slug !== active}>
            {/* Category header */}
            <div className="pb-hero relative isolate overflow-hidden rounded-3xl p-6 text-white shadow-2xl shadow-primary-900/20 sm:p-8">
              {c.image && (
                <Image
                  src={c.image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 60rem, 100vw"
                  className="pb-zoom -z-20 object-cover"
                />
              )}
              <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-secondary via-secondary/85 to-primary-900/30" />
              <div aria-hidden="true" className="pb-shine absolute inset-0 -z-10" />

              <span className="pb-up inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-md" style={delay(60)}>
                {c.courses.length} {c.courses.length === 1 ? "programme" : "programmes"}
              </span>
              <h2 className="pb-up mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl" style={delay(120)}>
                Explore <span className="text-gradient text-gradient-light">{c.title}</span>
              </h2>
              <p className="pb-up mt-2 max-w-2xl leading-7 text-slate-200" style={delay(180)}>
                {c.description}
              </p>
              <div className="pb-up mt-6 flex flex-wrap items-end justify-between gap-4" style={delay(240)}>
                <dl className="flex flex-wrap gap-3 text-sm">
                  {c.feeFrom && (
                    <div className="rounded-2xl bg-white/10 px-4 py-2 ring-1 ring-white/15 backdrop-blur-md">
                      <dt className="text-xs text-slate-300">Fees from</dt>
                      <dd className="font-bold">{c.feeFrom}</dd>
                    </div>
                  )}
                  <div className="rounded-2xl bg-white/10 px-4 py-2 ring-1 ring-white/15 backdrop-blur-md">
                    <dt className="text-xs text-slate-300">Duration</dt>
                    <dd className="font-bold">{c.durations}</dd>
                  </div>
                </dl>
                <Link
                  href={c.href}
                  className="btn-shine group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-secondary transition hover:-translate-y-0.5 hover:bg-primary-600 hover:text-white"
                >
                  {c.courses.length === 1 ? "View programme" : `View all ${c.title}`}
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            {/* Course cards */}
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {c.courses.map((course, i) => (
                <article
                  key={course.href}
                  style={delay(200 + i * 90)}
                  className="pb-card group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-900/10"
                >
                  {/* Accent line that draws across on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary-600 to-orange-400 transition-transform duration-500 group-hover:scale-x-100"
                  />
                  {/* Soft glow in the corner on hover */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-16 -right-16 size-40 rounded-full bg-primary-100/0 blur-2xl transition duration-500 group-hover:bg-primary-100/70"
                  />

                  <div className="relative flex items-center justify-between">
                    <span className="rounded-full bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-700 ring-1 ring-primary-100">
                      {course.level}
                    </span>
                    <span aria-hidden="true" className="font-logo text-3xl leading-none font-extrabold text-slate-100 transition group-hover:text-primary-100">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-3 leading-snug font-bold text-secondary transition group-hover:text-primary-600">
                    {/* Stretched link: covers the whole card, so the h3 must not be positioned */}
                    <Link href={course.href} className="after:absolute after:inset-0 after:z-10">
                      {course.title}
                    </Link>
                  </h3>
                  <p className="relative mt-1.5 line-clamp-2 text-sm leading-6 text-slate-600">{course.summary}</p>

                  <dl className="relative mt-4 space-y-2 border-t border-dashed border-slate-200 pt-4 text-sm text-slate-600">
                    <Meta label="Duration" d="M12 6v6l4 2M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z">
                      {course.duration} · {course.mode}
                    </Meta>
                    <Meta label="Eligibility" d="M22 10 12 5 2 10l10 5 10-5ZM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5">
                      {course.eligibility}
                    </Meta>
                  </dl>

                  <div className="relative mt-auto pt-5">
                    <p className="flex items-baseline gap-1.5">
                      <span className="text-xl font-extrabold text-secondary">
                        {course.fee ? course.fee.replace(" per year", "") : "Fee on request"}
                      </span>
                      {course.fee && <span className="text-xs text-slate-500">per year</span>}
                    </p>
                    {/* Looks like a button; the title's stretched link makes the whole card clickable */}
                    <span className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-primary-50 px-4 py-2.5 text-sm font-semibold text-primary-700 transition duration-300 group-hover:bg-primary-600 group-hover:text-white">
                      View details
                      <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function Meta({ label, d, children }: { label: string; d: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-2">
      <dt className="sr-only">{label}</dt>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 size-4 shrink-0 text-primary-500" aria-hidden="true">
        <path d={d} />
      </svg>
      <dd>{children}</dd>
    </div>
  );
}
