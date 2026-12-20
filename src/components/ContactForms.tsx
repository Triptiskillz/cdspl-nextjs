"use client";

import { useEffect, useState } from "react";
import { EnquiryForm, type EnquiryType } from "./EnquiryForm";

type Tab = {
  type: EnquiryType;
  label: string;
  text?: string;
  options?: string[];
  /** A link to `#<hash>` opens this tab (e.g. "#apply" on the Talent Hiring page). */
  hash?: string;
};

/** One card with a tab per form: the contact page's two enquiry forms, or hire / apply on Talent Hiring. */
export function ContactForms({ tabs, onDark = false }: { tabs: Tab[]; /** Tab bar styled for a dark background. */ onDark?: boolean }) {
  const [active, setActive] = useState(tabs[0].type);
  const current = tabs.find((t) => t.type === active)!;

  useEffect(() => {
    const open = () => {
      const t = tabs.find((x) => x.hash && `#${x.hash}` === window.location.hash);
      if (t) setActive(t.type);
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, [tabs]);

  return (
    <div>
      {tabs.map((t) => t.hash && <span key={t.hash} id={t.hash} aria-hidden="true" className="block scroll-mt-28" />)}
      <div role="tablist" aria-label="Enquiry type" className={`grid grid-cols-2 gap-1 rounded-2xl p-1.5 ${onDark ? "bg-white/10 ring-1 ring-white/15 backdrop-blur" : "bg-slate-100"}`}>
        {tabs.map((t) => {
          const selected = t.type === active;
          return (
            <button
              key={t.type}
              type="button"
              role="tab"
              id={`tab-${t.type}`}
              aria-selected={selected}
              aria-controls={`panel-${t.type}`}
              onClick={() => setActive(t.type)}
              className={`rounded-xl px-3 py-3 text-sm font-semibold transition sm:text-base ${
                selected
                  ? "bg-white text-primary-700 shadow-md shadow-slate-900/10"
                  : onDark
                    ? "text-white/80 hover:text-white"
                    : "text-slate-600 hover:text-secondary"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {current.text ? <p className={`mt-4 mb-5 ${onDark ? "text-slate-300" : "text-slate-600"}`}>{current.text}</p> : <div className="h-4" />}
      {/* Both forms stay mounted so switching tabs keeps what was typed. */}
      {tabs.map((t) => (
        <div key={t.type} role="tabpanel" id={`panel-${t.type}`} aria-labelledby={`tab-${t.type}`} hidden={t.type !== active}>
          <EnquiryForm type={t.type} programmes={t.options} />
        </div>
      ))}
    </div>
  );
}
