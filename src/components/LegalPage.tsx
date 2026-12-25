import type { Metadata } from "next";
import { Icon, icons } from "./Icon";
import { HeroChip, PageHero } from "./PageHero";
import { legalPages, type LegalPage as LegalPageData } from "@/lib/pages";
import { formatDate } from "@/lib/blog";
import { fullAddress, siteConfig } from "@/lib/site";

type Key = keyof typeof legalPages;

export function legalMetadata(key: Key): Metadata {
  const p = legalPages[key];
  return {
    title: p.title,
    description: `${p.title} of ${siteConfig.name}.`,
    alternates: { canonical: p.path },
    openGraph: { url: p.path },
  };
}

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function LegalPage({ page }: { page: Key }) {
  const p: LegalPageData = legalPages[page];
  const sections = [...p.sections.map((s) => s.heading), "Contact us"];

  return (
    <>
      <PageHero crumbs={[{ href: p.path, label: p.label }]} eyebrow="Legal" title={p.title}>
        <HeroChip>
          <Icon path={icons.calendar} className="size-4 text-primary-600" />
          {p.dateLabel ?? "Last updated"}: {formatDate(p.updated)}
        </HeroChip>
      </PageHero>

      <div className="container-page after-hero grid gap-10 pb-20 lg:grid-cols-[16rem_1fr]">
        <nav aria-label="On this page" className="hidden lg:block">
          <div className="sticky top-28 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-500 uppercase">
              <Icon path={icons.file} className="size-4" />
              On this page
            </p>
            <ol className="mt-4 space-y-1 text-sm">
              {sections.map((h) => (
                <li key={h}>
                  <a
                    href={`#${slug(h)}`}
                    className="block rounded-lg border-l-2 border-transparent px-3 py-1.5 text-slate-600 transition hover:border-primary-500 hover:bg-primary-50 hover:text-primary-700"
                  >
                    {h}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="space-y-6">
          {p.intro && (
            <div className="space-y-3 leading-7 text-slate-700">
              {p.intro.map((t, i) => (
                <p key={t} className={i === 0 ? "text-xl font-bold text-secondary" : ""}>
                  {t}
                </p>
              ))}
            </div>
          )}
          {p.sections.map((s, i) => (
            <section key={s.heading} id={slug(s.heading)} className="reveal scroll-mt-28 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="flex items-center gap-3 text-xl font-bold text-secondary">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-50 text-sm text-primary-700">{i + 1}</span>
                {s.heading}
              </h2>
              {s.body.map((b, j) =>
                typeof b === "string" ? (
                  <p key={j} className="mt-3 leading-7 text-slate-700">
                    {b}
                  </p>
                ) : "sub" in b ? (
                  <h3 key={j} className="mt-6 font-bold text-secondary">
                    {b.sub}
                  </h3>
                ) : (
                  <ul key={j} className="mt-3 list-disc space-y-1.5 pl-6 leading-7 text-slate-700 marker:text-primary-600">
                    {b.list.map((t) => (
                      <li key={t}>{t}</li>
                    ))}
                  </ul>
                ),
              )}
            </section>
          ))}
          <section id="contact-us" className="reveal relative isolate scroll-mt-28 overflow-hidden rounded-2xl bg-secondary p-6 text-white sm:p-8">
            <div aria-hidden="true" className="absolute -top-20 -right-20 -z-10 size-60 rounded-full bg-primary-600/40 blur-3xl" />
            <h2 className="text-xl font-bold">Contact us</h2>
            {p.contact && <p className="mt-3 leading-7 text-slate-300">{p.contact}</p>}
            <p className="mt-3 leading-7 text-slate-300">
              {siteConfig.name}, {fullAddress()}. Email:{" "}
              <a href={`mailto:${siteConfig.email}`} className="font-semibold text-primary-300 hover:text-white">
                {siteConfig.email}
              </a>
            </p>
          </section>
        </div>
      </div>
    </>
  );
}
