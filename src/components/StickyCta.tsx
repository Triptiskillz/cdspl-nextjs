"use client";

import { useEffect, useState } from "react";

/**
 * Phones and tablets only: a button pinned to the bottom of the screen that jumps to the page's form (`#enquiry`).
 * Hidden while the form itself is on screen, and at the very top of the page. Leaves room for the chat button.
 */
export function StickyCta({ label, target = "enquiry" }: { label: string; target?: string }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const form = document.getElementById(target);
    if (!form) return;
    let formVisible = true;
    const update = () => setShow(!formVisible && window.scrollY > 400);
    const io = new IntersectionObserver(([e]) => {
      formVisible = e.isIntersecting;
      update();
    });
    io.observe(form);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, [target]);

  return (
    <a
      href={`#${target}`}
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
      className={`group fixed bottom-4 left-4 z-40 flex h-14 items-center justify-center gap-2 rounded-2xl bg-primary-600 px-5 font-semibold text-white shadow-2xl shadow-primary-900/40 ring-1 ring-white/20 transition duration-300 sm:bottom-6 sm:left-6 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"
      } right-[5.5rem] sm:right-auto`}
    >
      {label}
      <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
        →
      </span>
    </a>
  );
}
