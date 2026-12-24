import Image from "next/image";
import Link from "next/link";
import { Icon, icons } from "./Icon";
import { jobDegree, type Step } from "@/lib/jobDegree";
import { universityPartners } from "@/lib/site";

// Sections of the "Job + Degree Program" story (mba-marketing.docx), shared by the
// MBA category page and the MBA course pages. `degree` is the short name used in the copy, e.g. "MBA".

const stepIcons = [icons.chat, icons.cap, icons.briefcase, icons.book, icons.file, icons.rocket];

/** "How does the … Program work?" — numbered step cards, shared with the Job + Diploma pages. */
export function HowItWorks({
  steps,
  program = jobDegree.eyebrow,
  intro = "Our Job + Degree Program integrates employment opportunities with higher education, so you develop academically and professionally at the same time.",
}: {
  steps: Step[];
  program?: string;
  intro?: string;
}) {
  return (
    <section className="section relative isolate overflow-hidden bg-gradient-to-b from-white via-primary-50/50 to-white">
      <div aria-hidden="true" className="grid-pattern -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" />
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="eyebrow">{program}</p>
          <h2 className="heading mt-2">
            How does the {program} <span className="text-gradient">work?</span>
          </h2>
          <p className="reveal mt-4 leading-7 text-slate-600">
            {intro}
          </p>
        </div>

        <ol className={`stagger relative mt-14 grid gap-5 md:grid-cols-2 ${steps.length % 4 === 0 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {steps.map((s, i) => (
            <li
              key={s.title}
              style={{ "--i": i % (steps.length % 4 === 0 ? 4 : 3) } as React.CSSProperties}
              className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-900/10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-primary-600 to-orange-400 transition-transform duration-500 group-hover:scale-x-100"
              />
              <div className="flex items-center justify-between">
                <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-800 text-white shadow-lg shadow-primary-900/20 transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon path={stepIcons[i % stepIcons.length]} className="size-5" />
                </span>
                <span className="font-logo text-4xl leading-none font-extrabold text-slate-100 transition group-hover:text-primary-100">
                  <span className="sr-only">Step </span>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-secondary">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Salary-based fee deduction: benefits list + optional annual fee card. */
export function SalaryFees({ degree, fee }: { degree: string; fee?: string }) {
  const f = jobDegree.fees;
  return (
    <section className="relative isolate overflow-hidden bg-secondary py-16 text-white sm:py-24">
      <div aria-hidden="true" className="absolute -top-32 left-1/4 -z-10 size-96 rounded-full bg-primary-700/30 blur-3xl" />
      <div aria-hidden="true" className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="container-page grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div className="reveal">
          <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">Salary-based fee deduction</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Affordable higher education, <span className="text-gradient">paid from your salary</span>
          </h2>
          <p className="mt-5 leading-8 text-slate-300">{f.intro(degree)}</p>
          {fee && (
            <div className="mt-8 inline-flex items-center gap-5 rounded-2xl border border-white/10 bg-white/5 px-6 py-4 backdrop-blur">
              <div>
                <p className="text-xs text-slate-400">Programme fee</p>
                <p className="text-3xl font-extrabold">
                  {fee.replace(" per year", "")}
                  <span className="text-base font-medium text-slate-400"> / year</span>
                </p>
              </div>
              <span className="h-10 w-px bg-white/15" />
              <p className="max-w-40 text-sm text-slate-300">Paid as monthly deductions from your salary</p>
            </div>
          )}
        </div>

        <div>
          <ul className="stagger space-y-3">
            {f.benefits(degree).map((b, i) => (
              <li
                key={b}
                style={{ "--i": i } as React.CSSProperties}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition hover:border-primary-500/50 hover:bg-white/[0.08]"
              >
                <span className="grid size-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary-500 to-primary-700 shadow-lg shadow-black/30">
                  <Icon path={icons.check} className="size-4" />
                </span>
                <span className="pt-1 text-slate-200">{b}</span>
              </li>
            ))}
          </ul>
          <p className="mt-5 flex gap-2 text-sm leading-6 text-slate-400">
            <Icon path={icons.file} className="mt-0.5 size-4 shrink-0 text-primary-400" />
            <span>
              <span className="font-semibold text-slate-300">Note:</span> {f.note}
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}

/** University partnerships with partner logos. */
export function UniversityPartners({ text }: { text: string[] }) {
  return (
    <section className="section">
      <div className="container-page grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <div>
          <p className="eyebrow">University partners</p>
          <h2 className="heading mt-2">
            Our university <span className="text-gradient">partnerships</span>
          </h2>
          <div className="reveal mt-5 space-y-4 leading-7 text-slate-600">
            {text.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
          <Link href="/contact" className="btn-primary group mt-8 gap-2">
            Ask about university options
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
        <ul className="stagger grid grid-cols-2 gap-4">
          {universityPartners.map((u, i) => (
            <li
              key={u.name}
              style={{ "--i": i } as React.CSSProperties}
              className="group flex flex-col items-center rounded-3xl border border-slate-200 bg-white p-5 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/10"
            >
              <span className="relative block h-20 w-full">
                <Image
                  src={u.logo}
                  alt={`${u.name} logo`}
                  fill
                  sizes="(min-width: 1024px) 14rem, 45vw"
                  className="object-contain transition duration-500 group-hover:scale-105"
                />
              </span>
              <span className="mt-3 text-sm font-semibold text-secondary">{u.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
