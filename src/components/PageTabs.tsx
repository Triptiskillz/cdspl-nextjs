"use client";

import { useEffect, useState, type ReactNode } from "react";

type Tab = { id: string; label: string; panel: ReactNode };

/**
 * Tab bar that sticks under the header, with an action button on the right; one panel shows at a time.
 * A link to `#<id>` opens that tab.
 */
export function PageTabs({
  tabs,
  action,
  label,
}: {
  tabs: Tab[];
  action: { href: string; label: string };
  /** Accessible name of the tab list. */
  label: string;
}) {
  const [active, setActive] = useState(tabs[0].id);

  useEffect(() => {
    const open = () => {
      const t = tabs.find((x) => `#${x.id}` === window.location.hash);
      if (t) setActive(t.id);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [tabs]);

  const choose = (id: string) => {
    setActive(id);
    // When the bar is stuck to the top (reader scrolled into a long panel), bring the new panel's start into view.
    const bar = document.getElementById("page-tabs");
    if (bar && bar.getBoundingClientRect().top <= 80) bar.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div>
      <div
        id="page-tabs"
        className="sticky-under-header sticky top-14 z-30 scroll-mt-14 border-b border-slate-200 bg-white/95 backdrop-blur lg:top-16 lg:scroll-mt-16"
      >
        <div className="container-page flex items-center gap-4">
          <div role="tablist" aria-label={label} className="-mb-px flex flex-1 gap-1 overflow-x-auto sm:gap-6">
            {tabs.map((t) => {
              const selected = t.id === active;
              return (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  id={`tab-${t.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${t.id}`}
                  onClick={() => choose(t.id)}
                  className={`shrink-0 border-b-[3px] px-2 py-4 text-sm font-semibold whitespace-nowrap transition sm:text-base ${
                    selected ? "border-primary-600 text-primary-700" : "border-transparent text-slate-600 hover:text-secondary"
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </div>
          <a href={action.href} className="btn-primary hidden shrink-0 px-5 py-2.5 text-sm sm:inline-flex">
            {action.label}
          </a>
        </div>
      </div>
      {tabs.map((t) => (
        <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} hidden={t.id !== active}>
          <span id={t.id} aria-hidden="true" />
          <div className="animate-in">{t.panel}</div>
        </div>
      ))}
    </div>
  );
}
