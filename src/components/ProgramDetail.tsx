import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "./CtaBand";
import { Icon, icons } from "./Icon";
import { HeroChip, PageHero } from "./PageHero";
import { categoryImages } from "@/lib/images";
import { JsonLd } from "./JsonLd";
import { categoryPath, coursePath, getCategory, getCourse, getCourses, wilp } from "@/lib/content";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function courseStaticParams() {
  return getCourses().map((c) => ({ category: c.category, course: c.slug }));
}

export function courseMetadata(category: string, slug: string): Metadata {
  const c = getCourse(category, slug);
  if (!c) return {};
  const path = coursePath(c);
  return {
    title: c.title,
    description: c.summary,
    alternates: { canonical: path },
    openGraph: { url: path, title: c.title, description: c.summary },
  };
}

export function CourseDetail({ category, slug }: { category: string; slug: string }) {
  const c = getCourse(category, slug);
  const cat = getCategory(category);
  if (!c || !cat) notFound();
  const path = coursePath(c);
  const siblings = getCourses(cat.slug).length > 1;

  return (
    <>
      <PageHero
        crumbs={[
          { href: wilp.path, label: wilp.label },
          ...(siblings ? [{ href: categoryPath(cat), label: cat.title }] : []),
          { href: path, label: c.title },
        ]}
        eyebrow={`${wilp.label} · ${cat.title}`}
        title={c.title}
        intro={c.summary}
        image={categoryImages[cat.slug]}
      >
        <HeroChip>
          <Icon path={icons.cap} className="size-4 text-primary-600" />
          {c.level}
        </HeroChip>
        <HeroChip>
          <Icon path={icons.clock} className="size-4 text-primary-600" />
          {c.duration}
        </HeroChip>
        <HeroChip>
          <Icon path={icons.monitor} className="size-4 text-primary-600" />
          {c.mode}
        </HeroChip>
      </PageHero>

      <div className="container-page grid gap-10 pb-16 lg:grid-cols-3">
        <article className="space-y-14 lg:col-span-2">
          <section>
            <h2 className="text-2xl font-bold text-secondary">Overview</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{c.description}</p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary">
              What you&apos;ll <span className="text-gradient">learn</span>
            </h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {c.outcomes.map((o) => (
                <li key={o} className="reveal group flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md">
                  <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">
                    <Icon path={icons.check} className="size-4" />
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-secondary">Curriculum</h2>
            <ol className="relative mt-6 space-y-4 before:absolute before:top-2 before:bottom-2 before:left-5 before:w-px before:bg-gradient-to-b before:from-primary-500 before:to-primary-100">
              {c.syllabus.map((m, i) => (
                <li key={m.title} className="reveal relative flex gap-5">
                  <span className="relative z-10 grid size-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-primary-500 to-primary-800 font-bold text-white shadow-lg shadow-primary-900/20 ring-4 ring-white">
                    {i + 1}
                  </span>
                  <div className="flex-1 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                    <h3 className="font-semibold text-secondary">{m.title}</h3>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {m.topics.map((t) => (
                        <li key={t} className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="reveal flex gap-4 rounded-2xl border border-primary-100 bg-primary-50/60 p-6">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-primary-600 shadow-sm">
              <Icon path={icons.award} />
            </span>
            <div>
              <h2 className="text-xl font-bold text-secondary">Eligibility</h2>
              <p className="mt-2 leading-7 text-slate-700">{c.eligibility}</p>
            </div>
          </section>
        </article>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            <div className="bg-animated relative isolate p-6 text-white">
              <div aria-hidden="true" className="grid-pattern -z-10 opacity-30" />
              <p className="text-sm text-primary-100">Programme type</p>
              <p className="text-2xl font-extrabold">{c.level}</p>
            </div>
            <div className="p-6">
              <dl className="space-y-3 text-sm">
                {[
                  [icons.clock, "Duration", c.duration],
                  [icons.monitor, "Mode", c.mode],
                  [icons.briefcase, "Format", "Work integrated"],
                  [icons.file, "Fee", c.fee ?? "On request"],
                ].map(([icon, k, v]) => (
                  <div key={k} className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3">
                    <dt className="flex items-center gap-2 text-slate-500">
                      <Icon path={icon} className="size-4 text-primary-600" />
                      {k}
                    </dt>
                    <dd className="text-right font-semibold text-secondary">{v}</dd>
                  </div>
                ))}
              </dl>
              {c.fee && (
                <p className="mt-4 flex gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-800">
                  <Icon path={icons.check} className="mt-0.5 size-4 shrink-0" />
                  No upfront payment — fees are paid as monthly deductions from your salary.
                </p>
              )}
              <Link href={`/contact?course=${encodeURIComponent(c.title)}`} className="btn-primary group mt-6 w-full gap-2 py-3">
                Enquire / Enrol now <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
              <Link href={siblings ? categoryPath(cat) : wilp.path} className="btn-secondary mt-3 w-full">
                {siblings ? `View all ${cat.title} programmes` : "View all WILP programmes"}
              </Link>
            </div>
          </div>
        </aside>
      </div>

      <CtaBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: c.title,
          description: c.description,
          url: absoluteUrl(path),
          educationalLevel: c.level,
          coursePrerequisites: c.eligibility,
          provider: { "@type": "EducationalOrganization", name: siteConfig.name, sameAs: siteConfig.url },
          hasCourseInstance: {
            "@type": "CourseInstance",
            courseMode: c.mode,
            courseWorkload: c.durationISO,
          },
        }}
      />
    </>
  );
}
