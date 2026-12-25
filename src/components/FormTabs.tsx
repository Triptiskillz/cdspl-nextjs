"use client";

import { useEffect, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = {
  /** Links to `#hash` from anywhere on the site open this tab. */
  hash: string;
  label: string;
  content: ReactNode;
};

/** One form card (FormCard) per tab, e.g. Hire Talent / Apply for a Job. */
export function FormTabs({ label, tabs }: { label: string; tabs: Tab[] }) {
  const hashes = tabs.map((t) => t.hash).join(" ");
  const [active, setActive] = useState(tabs[0].hash);

  useEffect(() => {
    const open = (hash: string) => {
      if (!hash || !hashes.split(" ").includes(hash)) return;
      setActive(hash);
      // The browser cannot scroll to a panel that was still hidden, so scroll to the tabs.
      requestAnimationFrame(() => document.getElementById("form-tabs")?.scrollIntoView());
    };
    const fromUrl = () => open(window.location.hash.slice(1));
    // A link whose hash is already in the address bar fires no hashchange, and Next's own links never do.
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element && e.target.closest("a");
      if (link && link.pathname === window.location.pathname) open(link.hash.slice(1));
    };
    fromUrl();
    window.addEventListener("hashchange", fromUrl);
    document.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("hashchange", fromUrl);
      document.removeEventListener("click", onClick);
    };
  }, [hashes]);

  const onKeyDown = (e: KeyboardEvent, i: number) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(i + step + tabs.length) % tabs.length].hash;
    setActive(next);
    document.getElementById(`tab-${next}`)?.focus();
  };

  return (
    <div id="form-tabs" className="scroll-mt-24">
      <div
        role="tablist"
        aria-label={label}
        className="mx-auto grid max-w-lg grid-cols-2 gap-1 rounded-full bg-white p-1.5 shadow-lg ring-1 shadow-primary-900/10 ring-primary-100"
      >
        {tabs.map((t, i) => {
          const selected = t.hash === active;
          return (
            <button
              key={t.hash}
              type="button"
              role="tab"
              id={`tab-${t.hash}`}
              aria-selected={selected}
              aria-controls={t.hash}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.hash)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={`rounded-full px-3 py-3 font-semibold transition ${
                selected
                  ? "bg-primary-600 text-white shadow-md shadow-primary-900/25"
                  : "text-slate-600 hover:bg-primary-50 hover:text-primary-700"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {/* Every form stays mounted so switching tabs keeps what was typed. */}
      {tabs.map((t) => (
        <div key={t.hash} id={t.hash} role="tabpanel" aria-labelledby={`tab-${t.hash}`} hidden={t.hash !== active} className="mt-6">
          {t.content}
        </div>
      ))}
    </div>
  );
}
