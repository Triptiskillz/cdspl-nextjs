"use client";

import { createContext, Suspense, useActionState, useContext, useState, type InputHTMLAttributes } from "react";
import { useSearchParams } from "next/navigation";
import { submitEnquiry, type EnquiryState } from "@/lib/actions";
import { partnerTypes } from "@/lib/partner";
import { campusQualifications, experienceLevels, passingYears, RESUME_MAX_MB, resumeAccept } from "@/lib/jobs";

// Two looks: the default white card with labels above fields, and `flat` — fields sit straight on a coloured card,
// with the label as placeholder text (Campus Connect hero).
const styles = {
  card: {
    form: "reveal relative space-y-5 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-slate-900/5 sm:p-8",
    field:
      "mt-1.5 block w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 transition placeholder:text-slate-400 hover:border-slate-300 focus:border-primary-500 focus:bg-white focus:ring-4 focus:ring-primary-100 focus:outline-none",
    label: "block text-sm font-medium text-slate-700",
    labelText: "",
    note: "text-center text-xs text-slate-500",
    button: "btn-primary group w-full gap-2 py-3.5 text-base disabled:opacity-60",
  },
  flat: {
    form: "relative space-y-3",
    field:
      "block w-full rounded-lg border border-white/30 bg-white/10 px-4 py-3 text-white transition placeholder:text-white/70 hover:border-white/50 focus:border-white focus:bg-white/15 focus:ring-2 focus:ring-white/40 focus:outline-none [&>option]:text-secondary",
    label: "block",
    labelText: "sr-only",
    note: "text-xs text-white/75",
    button:
      "group mx-auto flex items-center justify-center gap-2 rounded-lg bg-secondary px-8 py-3 font-semibold text-white shadow-lg shadow-black/30 transition hover:bg-black disabled:opacity-60",
  },
};
const Flat = createContext(false);
const useStyles = () => styles[useContext(Flat) ? "flat" : "card"];

/** Label + input. In the flat look the label is visually hidden and shown as the placeholder instead. */
function TextField({
  label,
  required,
  className = "",
  placeholder,
  ...input
}: { label: string; placeholder: string } & InputHTMLAttributes<HTMLInputElement>) {
  const s = useStyles();
  const flat = s === styles.flat;
  const text = `${label}${required ? " *" : ""}`;
  return (
    <label className={`${s.label} ${className}`}>
      <span className={s.labelText}>{text}</span>
      <input required={required} {...input} placeholder={flat ? text : placeholder} className={s.field} />
    </label>
  );
}

type SelectProps = { name: string; title: string; options: string[]; placeholder: string; required?: boolean };

/** Pre-selects the programme from ?course=… (course pages link here with it). */
function CourseSelect(props: SelectProps) {
  const course = useSearchParams().get("course") ?? "";
  return <SelectField {...props} defaultValue={props.options.includes(course) ? course : ""} />;
}

function SelectField({
  name,
  title,
  options,
  placeholder,
  required,
  defaultValue = "",
}: SelectProps & { defaultValue?: string }) {
  const s = useStyles();
  const flat = s === styles.flat;
  return (
    <label className={s.label}>
      <span className={s.labelText}>
        {title}
        {required && " *"}
      </span>
      <select name={name} defaultValue={defaultValue} required={required} className={s.field}>
        <option value="" disabled={required}>
          {flat ? `${title}${required ? " *" : ""}` : placeholder}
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

export type EnquiryType = "general" | "employer" | "wilp" | "other" | "jobseeker" | "campus" | "partner";

const phoneRules = { pattern: "[+0-9 \\-]{10,15}", title: "Enter a valid phone number (at least 10 digits)" };

export function EnquiryForm({
  type = "general",
  programmes = [],
  flat = false,
}: {
  type?: EnquiryType;
  /** Options for the programme / "I'm enquiring about" dropdown (not used by employer forms). */
  programmes?: string[];
  /** Fields straight on a coloured card, labels as placeholders. */
  flat?: boolean;
}) {
  // Bumping the key remounts the form, clearing it and its result, for "Send another".
  const [round, setRound] = useState(0);
  return (
    <Flat.Provider value={flat}>
      <FormBody key={round} type={type} programmes={programmes} onReset={() => setRound((n) => n + 1)} />
    </Flat.Provider>
  );
}

/** Shown in place of the form once it has been sent. */
function ThankYou({ message, again, onReset }: { message: string; again: string; onReset: () => void }) {
  const flat = useStyles() === styles.flat;
  return (
    <div
      role="status"
      className={`animate-in rounded-3xl p-8 text-center ${flat ? "bg-white/10 ring-1 ring-white/25" : "border border-slate-200 bg-white shadow-2xl shadow-slate-900/5"}`}
    >
      <span
        className={`mx-auto grid size-16 place-items-center rounded-full ${flat ? "bg-white text-primary-600" : "bg-emerald-50 text-emerald-600 ring-8 ring-emerald-50/50"}`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} className="size-8" aria-hidden="true">
          <path d="M5 13l4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <p className={`mt-5 text-xl font-bold ${flat ? "text-white" : "text-secondary"}`}>{message}</p>
      <button
        type="button"
        onClick={onReset}
        className={`mt-6 text-sm font-semibold underline-offset-4 hover:underline ${flat ? "text-white/90" : "text-primary-700"}`}
      >
        {again}
      </button>
    </div>
  );
}

function FormBody({ type, programmes, onReset }: { type: EnquiryType; programmes: string[]; onReset: () => void }) {
  const [state, action, pending] = useActionState<EnquiryState, FormData>(submitEnquiry, null);
  const s = useStyles();
  const flat = s === styles.flat;
  const employer = type === "employer";
  const job = type === "jobseeker";
  // Campus drive registration (Campus Connect): like a job application, but asks for college, qualification and year.
  const campus = type === "campus";
  const candidate = job || campus;
  // Channel partner registration: phone, city and partner type; the message is optional.
  const partner = type === "partner";
  const optionalMessage = candidate || partner;
  // The contact page's two short lead forms: name, email, phone and topic — no message.
  const short = type === "wilp" || type === "other";
  const nameLabel = type === "wilp" || candidate || partner ? "Full name" : "Name";
  const emailLabel = employer ? "Work email" : type === "wilp" ? "Email address" : type === "other" ? "Email ID" : "Email";
  const gap = flat ? "gap-3" : "gap-5";

  const select: SelectProps | null =
    employer || candidate || partner || programmes.length === 0
      ? null
      : short
        ? {
            name: "programme",
            title: "I'm enquiring about",
            options: programmes,
            placeholder: "Select an option",
            required: true,
          }
        : {
            name: "programme",
            title: "Programme of interest",
            options: programmes,
            placeholder: "Not sure yet — help me choose",
          };

  if (state?.ok)
    return (
      <ThankYou
        message={state.message}
        again={
          type === "campus" || type === "jobseeker" || type === "partner" ? "Submit another registration" : "Send another message"
        }
        onReset={onReset}
      />
    );

  return (
    <form action={action} className={s.form}>
      {!flat && (
        <span
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-600 via-primary-400 to-orange-400"
        />
      )}
      <input type="hidden" name="type" value={type} />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
      <div className={`grid ${gap} ${short || flat ? "" : "sm:grid-cols-2"}`}>
        <TextField label={nameLabel} name="name" required autoComplete="name" placeholder="Enter your full name" />
        <TextField
          label={emailLabel}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder={employer ? "Enter your work email" : "Enter your email address"}
        />
      </div>
      {candidate && (
        <>
          <div className={`grid ${gap} sm:grid-cols-2`}>
            <TextField
              label="Phone number"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="Enter your phone number"
              {...phoneRules}
            />
            <TextField label="Current city" name="city" required autoComplete="address-level2" placeholder="Enter your current city" />
          </div>
          {campus ? (
            <>
              <TextField
                label="College / university"
                name="company"
                required
                maxLength={150}
                autoComplete="organization"
                placeholder="Enter your college or university"
              />
              <div className={`grid ${gap} sm:grid-cols-2`}>
                <SelectField name="programme" title="I am a" options={campusQualifications} placeholder="Select one" required />
                <SelectField
                  name="experience"
                  title="Year of passing"
                  options={passingYears}
                  placeholder="Select year"
                  required
                />
              </div>
            </>
          ) : (
            <div className={`grid ${gap} sm:grid-cols-2`}>
              <TextField label="Applying for" name="programme" required maxLength={150} placeholder="e.g. Sales Executive" />
              <SelectField
                name="experience"
                title="Experience"
                options={experienceLevels}
                placeholder="Select experience"
                required
              />
            </div>
          )}
          <label className={s.label}>
            <span className={flat ? "mb-1 block text-xs text-white/80" : ""}>
              Upload CV{" "}
              <span className={`font-normal ${flat ? "" : "text-slate-500"}`}>
                (optional, PDF or Word, up to {RESUME_MAX_MB} MB)
              </span>
            </span>
            <input
              name="resume"
              type="file"
              accept={resumeAccept}
              className={`${s.field} cursor-pointer py-2.5 file:mr-4 file:cursor-pointer file:rounded-lg file:border-0 file:px-4 file:py-2 file:text-sm file:font-semibold ${
                flat
                  ? "file:bg-white file:text-primary-700"
                  : "file:bg-primary-50 file:text-primary-700 hover:file:bg-primary-100"
              }`}
            />
          </label>
        </>
      )}
      {partner && (
        <>
          <div className={`grid ${gap} sm:grid-cols-2`}>
            <TextField
              label="Phone number"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              placeholder="Enter your phone number"
              {...phoneRules}
            />
            <TextField label="City" name="city" required autoComplete="address-level2" placeholder="Enter your city" />
          </div>
          <SelectField name="programme" title="I am a" options={partnerTypes} placeholder="Select one" required />
        </>
      )}
      {!candidate && !partner && (
        <div className={`grid ${gap} ${short || flat ? "" : "sm:grid-cols-2"}`}>
          {employer && (
            <TextField
              label="Company / organisation"
              name="company"
              required
              autoComplete="organization"
              placeholder="Enter your company name"
            />
          )}
          <TextField
            label={short ? "Phone number" : "Phone"}
            name="phone"
            type="tel"
            autoComplete="tel"
            required={short}
            className={employer || short || flat ? "" : "sm:col-span-2"}
            placeholder="Enter your phone number"
            {...(short ? phoneRules : {})}
          />
        </div>
      )}
      {select &&
        (type === "other" ? (
          <SelectField {...select} />
        ) : (
          <Suspense fallback={<SelectField {...select} />}>
            <CourseSelect {...select} />
          </Suspense>
        ))}
      {!short && (
        <label className={s.label}>
          <span className={s.labelText}>
            {employer ? "Your requirement *" : optionalMessage ? "Anything else we should know?" : "Message *"}
          </span>
          <textarea
            name="message"
            required={!optionalMessage}
            rows={flat ? 2 : optionalMessage ? 3 : 5}
            placeholder={
              flat
                ? employer
                  ? "Your requirement *"
                  : optionalMessage
                    ? "Anything else we should know?"
                    : "Message *"
                : employer
                  ? "Tell us about your hiring requirement"
                  : optionalMessage
                    ? "Add any other details (optional)"
                    : "Type your message here"
            }
            className={s.field}
          />
        </label>
      )}
      <button type="submit" disabled={pending} className={s.button}>
        {pending
          ? "Sending…"
          : campus || partner
            ? "Register now"
            : job
              ? "Submit application"
              : employer || short
                ? "Submit"
                : "Send message"}
        {!pending && (
          <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        )}
      </button>
      {!flat && <p className={s.note}>We usually reply within one working day.</p>}
      {state && !state.ok && (
        <p
          role="alert"
          className={`rounded-xl px-4 py-3 text-sm font-medium ${flat ? "bg-white text-primary-700" : "bg-primary-50 text-primary-700"}`}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
