"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/lib/site";
import { Logo } from "./Logo";

/**
 * Branded intro shown on a full page load / reload: the logo wipes in from the left, a red bar fills,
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
          <Logo className="page-loader__logo mx-auto h-10 sm:h-14" />
          <span className="page-loader__bar mx-auto mt-6 block h-1 w-40 rounded-full bg-primary-100 sm:w-56">
            <span className="block h-full rounded-full bg-gradient-to-r from-primary-700 via-primary-500 to-orange-400" />
          </span>
          <p className="page-loader__tag mt-4 text-xs font-semibold tracking-[0.3em] text-slate-500 uppercase">{siteConfig.motto}</p>
        </div>
      </div>
    </div>
  );
}
