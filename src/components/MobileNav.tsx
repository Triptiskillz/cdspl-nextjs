"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { NavItem } from "@/lib/nav";
import { siteConfig } from "@/lib/site";
import { Logo } from "./Logo";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);
  const close = () => setOpen(false);

  // Lock page scroll and close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const bar =
    "absolute left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-current transition duration-300";

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="relative grid size-11 place-items-center rounded-full text-slate-700 transition hover:bg-slate-100"
      >
        <span
          className={`${bar} ${open ? "top-1/2 rotate-45" : "top-[calc(50%-6px)]"}`}
        />
        <span className={`${bar} top-1/2 ${open ? "opacity-0" : ""}`} />
        <span
          className={`${bar} ${open ? "top-1/2 -rotate-45" : "top-[calc(50%+6px)]"}`}
        />
      </button>

      {open &&
        createPortal(
          <div className="fixed inset-0 z-50 lg:hidden">
            <button
              type="button"
              aria-label="Close menu"
              tabIndex={-1}
              onClick={close}
              className="absolute inset-0 bg-secondary/50 backdrop-blur-sm [animation:fade-in_.25s_ease-out]"
            />
            <nav
              id="mobile-menu"
              aria-label="Mobile"
              className="absolute inset-y-0 right-0 flex w-[min(24rem,90vw)] flex-col bg-white shadow-2xl [animation:slide-in_.35s_cubic-bezier(.22,1,.36,1)]"
            >
              <div className="flex h-16 items-center justify-between border-b border-slate-100 px-5">
                <Logo className="text-xl" />
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close menu"
                  className="grid size-10 place-items-center rounded-full text-slate-600 transition hover:rotate-90 hover:bg-slate-100"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>

              <ul className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
                {items.map((item, i) => (
                  <li
                    key={item.label}
                    className="animate-in"
                    style={d(60 + i * 50)}
                  >
                    {item.children ? (
                      <details
                        className="group"
                        open={isActive(item.href) || undefined}
                      >
                        <summary
                          className={`flex cursor-pointer list-none items-center justify-between rounded-xl px-3 py-3 text-base font-semibold transition ${
                            isActive(item.href)
                              ? "text-primary-700"
                              : "text-slate-800 hover:bg-slate-50"
                          }`}
                        >
                          {item.label}
                          <svg
                            width="16"
                            height="16"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="text-slate-400 transition-transform duration-300 group-open:rotate-180"
                            aria-hidden="true"
                          >
                            <path d="M6 9l6 6 6-6" />
                          </svg>
                        </summary>

                        {item.mega ? (
                          <div className="grid grid-cols-2 gap-2 px-1 pt-1 pb-3">
                            {item.children.map((g) => (
                              <Link
                                key={g.href}
                                href={g.href}
                                onClick={close}
                                className="group/tile relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-xl p-3 text-white"
                              >
                                {g.image && (
                                  <Image
                                    src={g.image.src}
                                    alt=""
                                    fill
                                    sizes="45vw"
                                    className="-z-20 object-cover transition duration-500 group-hover/tile:scale-110"
                                  />
                                )}
                                <span
                                  aria-hidden="true"
                                  className="absolute inset-0 -z-10 bg-gradient-to-t from-secondary/90 to-secondary/10"
                                />
                                <span className="text-sm font-bold">
                                  {g.label}
                                </span>
                                <span className="text-[11px] text-slate-200">
                                  {g.count}{" "}
                                  {g.count === 1 ? "programme" : "programmes"}
                                </span>
                              </Link>
                            ))}
                            <Link
                              href={item.href}
                              onClick={close}
                              className="col-span-2 rounded-xl bg-primary-50 py-2.5 text-center text-sm font-semibold text-primary-700 hover:bg-primary-100"
                            >
                              View all programmes →
                            </Link>
                          </div>
                        ) : (
                          <ul className="space-y-1 pb-2">
                            {item.children.map((c) => (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  onClick={close}
                                  aria-current={
                                    isActive(c.href) ? "page" : undefined
                                  }
                                  className="group/item flex items-center gap-3 rounded-xl px-3 py-2 transition hover:bg-primary-50 aria-[current=page]:bg-primary-50"
                                >
                                  {c.icon && (
                                    <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600 group-hover/item:bg-primary-600 group-hover/item:text-white">
                                      <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.8"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        className="size-[18px]"
                                        aria-hidden="true"
                                      >
                                        <path d={c.icon} />
                                      </svg>
                                    </span>
                                  )}
                                  <span>
                                    <span className="block text-sm font-medium text-slate-800">
                                      {c.label}
                                    </span>
                                    {c.description && (
                                      <span className="block text-xs text-slate-500">
                                        {c.description}
                                      </span>
                                    )}
                                  </span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </details>
                    ) : (
                      <Link
                        href={item.href}
                        onClick={close}
                        aria-current={isActive(item.href) ? "page" : undefined}
                        className="flex items-center justify-between rounded-xl px-3 py-3 text-base font-semibold text-slate-800 transition hover:bg-slate-50 aria-[current=page]:bg-primary-50 aria-[current=page]:text-primary-700"
                      >
                        {item.label}
                        {isActive(item.href) && (
                          <span
                            className="size-1.5 rounded-full bg-primary-600"
                            aria-hidden="true"
                          />
                        )}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="space-y-3 border-t border-slate-100 p-5">
                <Link
                  href="/contact"
                  onClick={close}
                  className="btn-primary w-full gap-2 py-3"
                >
                  Enquire now <span aria-hidden="true">→</span>
                </Link>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <a
                    href={`tel:${siteConfig.phoneHref}`}
                    className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 font-medium text-slate-700 hover:border-primary-200 hover:text-primary-600"
                  >
                    Call us
                  </a>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="flex items-center justify-center gap-2 rounded-lg border border-slate-200 py-2.5 font-medium text-slate-700 hover:border-primary-200 hover:text-primary-600"
                  >
                    Email us
                  </a>
                </div>
              </div>
            </nav>
          </div>,
          document.body,
        )}
    </div>
  );
}
