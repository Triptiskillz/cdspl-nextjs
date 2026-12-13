"use client";

import { Suspense, useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/lib/actions";

const field =
  "mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 transition placeholder:text-slate-400 hover:border-slate-300 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:outline-none";
const label = "block text-sm font-medium text-slate-700";

type SelectProps = { name: string; title: string; options: string[]; placeholder: string; required?: boolean };

/** Pre-selects the programme from ?course=… (course pages link here with it). */
function CourseSelect(props: SelectProps) {
  const course = useSearchParams().get("course") ?? "";
  return <SelectField {...props} defaultValue={props.options.includes(course) ? course : ""} />;
}

function SelectField({ name, title, options, placeholder, required, defaultValue = "" }: SelectProps & { defaultValue?: string }) {
  return (
    <label className={label}>
      {title}
      {required && " *"}
      <select name={name} defaultValue={defaultValue} required={required} className={field}>
        <option value="" disabled={required}>
          {placeholder}
        </option>
        {options.map((p) => (
          <option key={p} value={p}>
            {p}
          </option>
        ))}
      </select>
    </label>
  );
}

export type EnquiryType = "general" | "employer" | "wilp" | "other";

export function EnquiryForm({
  type = "general",
  programmes = [],
}: {
  type?: EnquiryType;
  /** Options for the programme / "I'm enquiring about" dropdown (not used by employer forms). */
  programmes?: string[];
}) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, null);
  const employer = type === "employer";
  // The contact page's two short lead forms: name, email, phone and topic — no message.
  const short = type === "wilp" || type === "other";
  const nameLabel = type === "wilp" ? "Full name" : "Name";
  const emailLabel = employer ? "Work email" : type === "wilp" ? "Email address" : type === "other" ? "Email ID" : "Email";

  const select: SelectProps | null =
    employer || programmes.length === 0
      ? null
      : short
        ? { name: "programme", title: "I'm enquiring about", options: programmes, placeholder: "Select an option", required: true }
        : { name: "programme", title: "Programme of interest", options: programmes, placeholder: "Not sure yet — help me choose" };

  return (
    <form
      action={action}
      className="reveal relative space-y-5 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/5 sm:p-8"
    >
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-600 via-primary-400 to-orange-400" />
      <input type="hidden" name="type" value={type} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className={`grid gap-5 ${short ? "" : "sm:grid-cols-2"}`}>
        <label className={label}>
          {nameLabel} *
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className={label}>
          {emailLabel} *
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <div className={`grid gap-5 ${short ? "" : "sm:grid-cols-2"}`}>
        {employer && (
          <label className={label}>
            Company / organisation *
            <input name="company" required autoComplete="organization" className={field} />
          </label>
        )}
        <label className={`${label} ${employer || short ? "" : "sm:col-span-2"}`}>
          {short ? "Phone number *" : "Phone"}
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required={short}
            placeholder={short ? "Enter your phone number" : undefined}
            pattern={short ? "[+0-9 \\-]{10,15}" : undefined}
            title={short ? "Enter a valid phone number (at least 10 digits)" : undefined}
            className={field}
          />
        </label>
      </div>
      {select &&
        (type === "other" ? (
          <SelectField {...select} />
        ) : (
          <Suspense fallback={<SelectField {...select} />}>
            <CourseSelect {...select} />
          </Suspense>
        ))}
      {!short && (
        <label className={label}>
          {employer ? "Your requirement *" : "Message *"}
          <textarea name="message" required rows={5} className={field} />
        </label>
      )}
      <button type="submit" disabled={pending} className="btn-primary group w-full gap-2 py-3.5 text-base disabled:opacity-60">
        {pending ? "Sending…" : employer || short ? "Submit" : "Send message"}
        {!pending && (
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        )}
      </button>
      <p className="text-center text-xs text-slate-500">We usually reply within one working day.</p>
      {state && (
        <p
          role="status"
          className={`rounded-xl px-4 py-3 text-sm font-medium ${state.ok ? "bg-emerald-50 text-emerald-700" : "bg-primary-50 text-primary-700"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
