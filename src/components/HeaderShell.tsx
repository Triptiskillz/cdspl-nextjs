"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";

/**
 * The site header's outer frame. On the home page it floats as a rounded white pill over the hero video
 * (the hero slides up underneath it — see HeroVideo); on every other page it is the usual full-width bar.
 */
export function HeaderShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === "/";
  const hidden = useHideOnScrollDown(pathname);

  if (home) {
    return (
      <header
        data-autohide
        data-hidden={hidden || undefined}
        style={{ viewTransitionName: "site-header" }}
        className="sticky top-0 z-40 px-2 pt-2 sm:px-4 sm:pt-3">
        <div className="mx-auto max-w-[90rem] rounded-full border border-white/70 bg-white/90 shadow-lg shadow-black/10 backdrop-blur-xl">
          {children}
        </div>
      </header>
    );
  }

  return (
    <header
      data-autohide
      data-hidden={hidden || undefined}
      style={{ viewTransitionName: "site-header" }}
      className="header-raise sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg"
    >
      {children}
    </header>
  );
}

/**
 * Hides the header while the user scrolls down (past the first 100px) and brings it back as soon as
 * they scroll up. Stays visible while a header menu is hovered or focused, and after navigation.
 */
function useHideOnScrollDown(resetKey: string) {
  // Remember which page the "hidden" flag belongs to, so it resets to visible on navigation.
  const [state, setState] = useState({ key: resetKey, hidden: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        if (Math.abs(delta) < 6) return; // ignore jitter
        const header = document.querySelector("header[data-autohide]");
        const menuOpen = header?.matches(":hover, :focus-within") ?? false;
        setState({ key: resetKey, hidden: delta > 0 && y > 100 && !menuOpen });
        lastY = y;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [resetKey]);

  return state.key === resetKey && state.hidden;
}
