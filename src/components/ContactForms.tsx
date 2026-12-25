"use client";

import { useState } from "react";
import { EnquiryForm, type EnquiryType } from "./EnquiryForm";

type Tab = {
  type: EnquiryType;
  label: string;
  text?: string;
  options?: string[];
};

/** The contact page's two enquiry forms, one tab each. */
export function ContactForms({ tabs }: { tabs: Tab[] }) {
  const [active, setActive] = useState(tabs[0].type);
  const current = tabs.find((t) => t.type === active)!;

  return (
    <div>
      <div role="tablist" aria-label="Enquiry type" className="grid grid-cols-2 gap-1 rounded-2xl bg-slate-100 p-1.5">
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
                  : "text-slate-600 hover:text-secondary"
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      {current.text ? <p className="mt-4 mb-5 text-slate-600">{current.text}</p> : <div className="h-4" />}
      {/* Both forms stay mounted so switching tabs keeps what was typed. */}
      {tabs.map((t) => (
        <div key={t.type} role="tabpanel" id={`panel-${t.type}`} aria-labelledby={`tab-${t.type}`} hidden={t.type !== active}>
          <EnquiryForm type={t.type} programmes={t.options} />
        </div>
      ))}
    </div>
  );
}
