"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type State = "idle" | "loading" | "done";

/**
 * Thin red progress bar at the top of the window while moving between pages.
 * Starts when an internal link to another page is clicked and completes when the new route renders.
 */
export function NavProgress() {
  const pathname = usePathname();
  const [state, setState] = useState<State>("idle");
  const [prevPath, setPrevPath] = useState(pathname);

  // Route changed → finish the bar (adjusting state during render, no effect needed).
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (state === "loading") setState("done");
  }

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || (a.target && a.target !== "_self") || a.hasAttribute("download")) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      setState("loading");
      // Safety net: never leave the bar hanging if a navigation is cancelled.
      clearTimeout(timeout);
      timeout = setTimeout(() => setState((s) => (s === "loading" ? "done" : s)), 10000);
    };
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      clearTimeout(timeout);
    };
  }, []);

  if (state === "idle") return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[3px]">
      <div
        className={`nav-progress h-full bg-gradient-to-r from-primary-700 via-primary-500 to-orange-400 shadow-[0_0_12px_var(--color-primary-500)] ${
          state === "done" ? "nav-progress--done" : ""
        }`}
        onAnimationEnd={(e) => {
          if (state === "done" && e.animationName === "nav-progress-out") setState("idle");
        }}
      />
    </div>
  );
}
