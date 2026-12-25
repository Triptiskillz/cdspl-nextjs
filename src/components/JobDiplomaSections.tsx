import Image from "next/image";
import { Icon, icons } from "./Icon";
import { JsonLd } from "./JsonLd";
import type { diplomaImages } from "@/lib/images";
import type { DiplomaDoc } from "@/lib/jobDiploma";

// Sections of a "Job + Diploma Program" course page (copy in lib/jobDiploma.ts).

// Shared with JobMswSections.tsx.
export const h2 = "text-2xl font-bold tracking-tight text-secondary sm:text-3xl";

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 flex gap-2 text-sm leading-6 text-slate-500">
      <Icon path={icons.file} className="mt-1 size-4 shrink-0 text-primary-500" />
      <span>{children}</span>
    </p>
  );
}

export function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 space-y-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-slate-700">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-600 text-white">
            <Icon path={icons.check} className="size-3" />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

export function MottoPills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-3 pb-2">
      {items.map((m) => (
        <li
          key={m}
          className="inline-flex items-center gap-2.5 rounded-full border border-primary-100 bg-white py-1.5 pr-5 pl-1.5 text-sm font-semibold text-secondary shadow-md shadow-primary-900/5"
        >
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary-500 to-primary-800 text-white">
            <Icon path={icons.check} className="size-3.5" />
          </span>
          {m}
        </li>
      ))}
    </ul>
  );
}

export function OverviewTable({ rows }: { rows: [label: string, value: string][] }) {
  return (
    <dl className="reveal mt-6 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {rows.map(([k, v]) => (
        <div
          key={k}
          className="grid gap-1 border-b border-slate-100 px-5 py-3.5 last:border-0 even:bg-slate-50/70 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:px-6"
        >
          <dt className="text-sm text-slate-500 sm:text-base">{k}</dt>
          <dd className="font-semibold text-secondary">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Main column, next to the sticky enquiry card. */
export function DiplomaArticle({ doc, photos }: { doc: DiplomaDoc; photos?: (typeof diplomaImages)[string] }) {
  return (
    <article className="min-w-0 space-y-16 lg:col-span-2">
      <section className="space-y-5">
        <MottoPills items={doc.motto.split(" | ")} />
        {doc.intro.map((t) => (
          <p key={t} className="text-lg leading-8 text-slate-600">
            {t}
          </p>
        ))}
        <p className="border-l-4 border-primary-600 pl-5 text-xl font-bold text-secondary">{doc.callout}</p>
      </section>

      <section>
        <h2 className={h2}>
          About the <span className="text-gradient">Job + Diploma Program</span>
        </h2>
        <div className="mt-4 space-y-4 leading-7 text-slate-600">
          {doc.about.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
      </section>

      <section>
        <h2 className={h2}>
          Program <span className="text-gradient">overview</span>
        </h2>
        <OverviewTable rows={doc.overview} />
      </section>

      <section>
        <h2 className={h2}>
          Why choose MySkillsVersity&apos;s <span className="text-gradient">Job + Diploma Program?</span>
        </h2>
        <ol className="stagger mt-6 grid gap-4 sm:grid-cols-2">
          {doc.why.map((w, i) => (
            <li
              key={w.title}
              style={{ "--i": i % 2 } as React.CSSProperties}
              className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 last:odd:sm:col-span-2 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/10"
            >
              <span className="font-logo text-3xl leading-none font-extrabold text-primary-100 transition group-hover:text-primary-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-bold text-secondary">{w.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{w.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <p className="eyebrow">Practical training &amp; industry exposure</p>
        <h2 className={`mt-2 ${h2}`}>
          {doc.training.title[0]} <span className="text-gradient">{doc.training.title[1]}</span>
        </h2>
        {photos && (
          <div className="reveal mt-6 grid gap-4 sm:grid-cols-2">
            {photos.training.map((p) => (
              <div key={p.src} className="relative aspect-[3/2] overflow-hidden rounded-3xl shadow-lg shadow-primary-900/10">
                <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 25rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
            ))}
          </div>
        )}
        <div className="mt-6 space-y-4 leading-7 text-slate-600">
          {doc.training.intro.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <ul className="stagger mt-6 grid gap-3 sm:grid-cols-2">
          {doc.training.areas.map((a, i) => (
            <li
              key={a}
              style={{ "--i": i % 2 } as React.CSSProperties}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-4 py-3 text-sm font-semibold text-secondary"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-600/10 text-primary-600">
                <Icon path={icons.check} className="size-4" />
              </span>
              {a}
            </li>
          ))}
        </ul>
        <Note>{doc.training.note}</Note>
      </section>

      <section>
        <h2 className={h2}>
          Job opportunities &amp; <span className="text-gradient">industry sectors</span>
        </h2>
        <p className="mt-3 leading-7 text-slate-600">{doc.jobs.intro}</p>
        {photos && (
          <div className="reveal relative mt-6 aspect-[2/1] overflow-hidden rounded-3xl shadow-lg shadow-primary-900/10">
            <Image src={photos.jobs.src} alt={photos.jobs.alt} fill sizes="(min-width: 1024px) 50rem, 100vw" className="object-cover" />
          </div>
        )}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <h3 className="font-bold text-secondary">Potential job profiles</h3>
          <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {doc.jobs.roles.map((r) => (
              <li key={r} className="flex items-center gap-2.5 text-slate-700">
                <Icon path={icons.briefcase} className="size-4 shrink-0 text-primary-600" />
                {r}
              </li>
            ))}
          </ul>
          <h3 className="mt-7 font-bold text-secondary">Industry sectors</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {doc.jobs.sectors.map((s) => (
              <li
                key={s}
                className="rounded-full bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 ring-1 ring-primary-100"
              >
                {s}
              </li>
            ))}
          </ul>
        </div>
        <Note>{doc.jobs.note}</Note>
      </section>

      <section className="reveal rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50/80 to-white p-6 sm:p-8">
        <h2 className={h2}>
          Eligibility <span className="text-gradient">criteria</span>
        </h2>
        <p className="mt-4 leading-7 text-slate-700">{doc.eligibility.intro}</p>
        <CheckList items={doc.eligibility.points} />
        <p className="mt-5 text-sm leading-6 text-slate-600">{doc.eligibility.note}</p>
      </section>
    </article>
  );
}

/** Who does what: academic partners, industry partners and MySkillsVersity. */
export function PartnershipModel({ doc }: { doc: DiplomaDoc }) {
  const partnerIcons = [icons.cap, icons.building, icons.users];
  return (
    <section className="section">
      <div className="container-page">
        <h2 className="heading mx-auto max-w-2xl text-center">
          Our academic &amp; industry <span className="text-gradient">partnership model</span>
        </h2>
        <div className="stagger mt-12 grid gap-5 lg:grid-cols-3">
          {doc.partners.map((p, i) => (
            <div
              key={p.title}
              style={{ "--i": i } as React.CSSProperties}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-800 text-white">
                <Icon path={partnerIcons[i % partnerIcons.length]} className="size-5" />
              </span>
              <h3 className="mt-5 text-lg font-bold text-secondary">{p.title}</h3>
              <div className="mt-2 space-y-3 text-sm leading-6 text-slate-600">
                {p.text.map((t) => (
                  <p key={t}>{t}</p>
                ))}
              </div>
              <p className="mt-5 text-sm font-semibold text-secondary">{p.listTitle}:</p>
              <div className="text-sm">
                <CheckList items={p.points} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/** FAQ accordion with FAQPage structured data. */
export function DiplomaFaqs({ faqs }: { faqs: DiplomaDoc["faqs"] }) {
  return (
    <section className="pb-16 sm:pb-24">
      <div className="container-page">
        <div className="mx-auto max-w-3xl">
          <h2 className="heading text-center">
            Frequently asked <span className="text-gradient">questions</span>
          </h2>
          <div className="mt-10 space-y-3">
            {faqs.map((f, i) => (
              <details
                key={f.q}
                name="course-faq"
                open={i === 0}
                className="group rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-primary-200 open:border-primary-200 open:shadow-lg open:shadow-primary-900/5"
              >
                <summary className="flex cursor-pointer list-none items-center gap-4 p-5 font-semibold text-secondary [&::-webkit-details-marker]:hidden">
                  <span className="flex-1">{f.q}</span>
                  <span
                    aria-hidden="true"
                    className="text-2xl leading-none font-normal text-primary-600 transition duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="px-5 pb-5 leading-7 text-slate-600">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }}
      />
    </section>
  );
}
