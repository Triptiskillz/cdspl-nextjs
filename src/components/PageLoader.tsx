"use client";

import { useEffect, useState, type CSSProperties } from "react";
import { siteConfig } from "@/lib/site";

const parts = [
  { text: "My", className: "text-secondary" },
  { text: "skills", className: "text-primary-600" },
  { text: "versity", className: "text-secondary" },
];
// Each letter with its running index, for the staggered rise.
const letters = parts.map((p, n) => ({
  ...p,
  chars: [...p.text].map((ch, k) => ({ ch, i: parts.slice(0, n).reduce((sum, q) => sum + q.text.length, 0) + k })),
}));

/**
 * Branded intro shown on a full page load / reload: the logo rises in letter by letter, a red bar fills,
 * then a white and a red curtain lift away. Pure CSS (see `.page-loader` in globals.css), so it always
 * finishes on its own, never blocks clicks, and is skipped for reduced-motion users.
 * It lives in the root layout, which persists across client navigations, so it only plays on real loads.
 *
 * When it finishes it sets <html data-loaded>, which removes the extra delay that holds page entrance
 * animations (.animate-in / .word-in) until the curtain lifts.
 */
export function PageLoader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    // Fallback in case the page hydrated after the curtain had already lifted.
    const t = setTimeout(finish, 2200);
    return () => clearTimeout(t);
  }, []);

  function finish() {
    document.documentElement.dataset.loaded = "";
    setDone(true);
  }

  if (done) return null;
  return (
    <div
      aria-hidden="true"
      className="page-loader"
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) finish();
      }}
    >
      <div className="page-loader__panel">
        <div className="text-center">
          <p className="font-logo text-4xl leading-none font-extrabold tracking-tight sm:text-6xl">
            {letters.map((p) => (
              <span key={p.text} className={p.className}>
                {p.chars.map(({ ch, i }) => (
                  <span key={i} className="page-loader__char" style={{ "--d": `${i * 35}ms` } as CSSProperties}>
                    {ch}
                  </span>
                ))}
              </span>
            ))}
          </p>
          <span className="page-loader__bar mx-auto mt-6 block h-1 w-40 rounded-full bg-primary-100 sm:w-56">
            <span className="block h-full rounded-full bg-gradient-to-r from-primary-700 via-primary-500 to-orange-400" />
          </span>
          <p className="page-loader__tag mt-4 text-xs font-semibold tracking-[0.3em] text-slate-500 uppercase">{siteConfig.motto}</p>
        </div>
      </div>
    </div>
  );
}
