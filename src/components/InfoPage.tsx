import type { Metadata } from "next";
import Link from "next/link";
import { Backdrop } from "./Backdrop";
import { CountUp } from "./CountUp";
import { Icon, icons } from "./Icon";
import { PageHero } from "./PageHero";
import { pageImages } from "@/lib/images";
import { EnquiryForm } from "./EnquiryForm";
import { morePages } from "@/lib/pages";
import { siteConfig } from "@/lib/site";
import { getCourses } from "@/lib/content";

type Key = keyof typeof morePages;

export function infoMetadata(key: Key): Metadata {
  const p = morePages[key];
  return {
    title: p.label,
    description: p.intro,
    alternates: { canonical: p.path },
    openGraph: { url: p.path, title: p.title, description: p.intro },
  };
}

const featureIcons = [icons.briefcase, icons.award, icons.users, icons.building, icons.file, icons.rocket];
const stepIcons = [icons.search, icons.chat, icons.rocket, icons.check];

export function InfoPage({ page }: { page: Key }) {
  const p = morePages[page];
  const steps = "steps" in p ? p.steps : undefined;
  const stats = "stats" in p ? p.stats : undefined;

  return (
    <>
      <PageHero
        crumbs={[{ href: p.path, label: p.label }]}
        eyebrow={p.eyebrow}
        title={p.title}
        intro={p.intro}
        image={pageImages[page]}
      >
        <a href="#enquiry" className="btn-primary group gap-2">
          {p.formTitle} <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </a>
        <Link href="/contact" className="btn-secondary">
          Talk to us
        </Link>
      </PageHero>

      {stats && (
        <section className="pt-6">
          <div className="container-page">
            <dl className="reveal bg-animated relative isolate grid grid-cols-2 overflow-hidden rounded-3xl text-white shadow-2xl shadow-primary-900/30 lg:grid-cols-4">
              <div aria-hidden="true" className="grid-pattern -z-10 opacity-25" />
              {stats.map((st, i) => (
                <div
                  key={st.label}
                  className={`flex flex-col-reverse p-6 text-center sm:p-8 ${i % 2 === 1 ? "border-l border-white/15" : ""} ${
                    i >= 2 ? "border-t border-white/15 lg:border-t-0" : ""
                  } ${i === 2 ? "lg:border-l" : ""}`}
                >
                  <dt className="text-sm text-primary-100">{st.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                    <CountUp value={st.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="section pt-6 sm:pt-8">
        <div className="container-page">
          <div className={`grid gap-6 sm:grid-cols-2 ${p.features.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {p.features.map((f, i) => (
              <div key={f.title} className="card group">
                <span className="grid size-12 place-items-center rounded-xl bg-primary-50 text-primary-600 transition duration-300 group-hover:-rotate-6 group-hover:bg-primary-600 group-hover:text-white">
                  <Icon path={featureIcons[i % featureIcons.length]} />
                </span>
                <h2 className="mt-5 text-lg font-bold text-secondary">{f.title}</h2>
                <p className="mt-2 text-sm leading-6 text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {steps && (
        <section className="section relative isolate overflow-hidden bg-secondary text-white">
          <Backdrop dark />
          <div className="container-page">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">Simple process</p>
              <h2 className="reveal mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                How it <span className="text-gradient">works</span>
              </h2>
            </div>
            <ol className={`relative mt-14 grid gap-8 sm:grid-cols-2 ${steps.length >= 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
              <div aria-hidden="true" className="absolute top-8 right-[16%] left-[16%] hidden h-px bg-gradient-to-r from-primary-600/0 via-primary-500 to-primary-600/0 lg:block" />
              {steps.map((st, i) => (
                <li key={st.title} className="reveal group relative text-center">
                  <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-800 shadow-lg shadow-primary-600/40 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                    <Icon path={stepIcons[i % stepIcons.length]} />
                    <span className="absolute -top-2 -right-2 grid size-6 place-items-center rounded-full bg-white text-xs font-bold text-primary-700">
                      {i + 1}
                    </span>
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{st.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-300">{st.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      <section id="enquiry" className="section scroll-mt-20 bg-gradient-to-b from-white to-primary-50/60">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Get started</p>
            <h2 className="heading mt-2">{p.formTitle}</h2>
            <p className="mt-4 text-lg leading-8 text-slate-600">{p.formText}</p>
            <ul className="mt-8 space-y-3">
              {p.features.slice(0, 3).map((f) => (
                <li key={f.title} className="flex items-center gap-3 text-slate-700">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-600 text-white">
                    <Icon path={icons.check} className="size-3.5" />
                  </span>
                  {f.title}
                </li>
              ))}
            </ul>
            <a
              href={`mailto:${siteConfig.email}`}
              className="card group mt-10 flex max-w-md items-center gap-4"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 text-white shadow-lg shadow-primary-900/20 transition group-hover:scale-110">
                <Icon path={icons.mail} />
              </span>
              <span>
                <span className="block text-sm text-slate-500">Prefer email?</span>
                <span className="block font-semibold text-secondary group-hover:text-primary-600">{siteConfig.email}</span>
              </span>
            </a>
          </div>
          <EnquiryForm type={p.formType} programmes={p.formType === "general" ? getCourses().map((c) => c.title) : []} />
        </div>
      </section>
    </>
  );
}
