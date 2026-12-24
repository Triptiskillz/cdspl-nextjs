import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "./CtaBand";
import { Icon, icons } from "./Icon";
import { HeroChip, PageHero } from "./PageHero";
import Image from "next/image";
import { categoryImages, pageImages } from "@/lib/images";
import { JsonLd } from "./JsonLd";
import { ProgramBrowser } from "./ProgramBrowser";
import { AdmissionsClosed } from "./AdmissionsClosed";
import {
  HowItWorks,
  SalaryFees,
  UniversityPartners,
} from "./JobDegreeSections";
import { getCategoryDoc, jobDegree } from "@/lib/jobDegree";
import {
  categoryPath,
  coursePath,
  getCategories,
  getCategory,
  getCourses,
  wilp,
  isAdmissionsOpen,
  type Course,
} from "@/lib/content";
import { absoluteUrl } from "@/lib/site";

function ItemListLd({ name, courses }: { name: string; courses: Course[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name,
        itemListElement: courses.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: absoluteUrl(coursePath(c)),
          name: c.title,
        })),
      }}
    />
  );
}

// ── /wilp-program ──────────────────────────────────────────

export const wilpMetadata: Metadata = {
  title: "WILP Programmes for Working Professionals",
  description: wilp.intro,
  alternates: { canonical: wilp.path },
  openGraph: { url: wilp.path, title: wilp.title, description: wilp.intro },
};

const benefits = [
  {
    icon: icons.briefcase,
    title: "Learn & earn",
    text: "Keep your job and salary while you study.",
  },
  {
    icon: icons.check,
    title: "No upfront fees",
    text: "Fees are paid as monthly deductions from your salary.",
  },
  {
    icon: icons.award,
    title: "Recognised degrees",
    text: "UGC-recognised and UGC/AICTE-approved universities.",
  },
  {
    icon: icons.clock,
    title: "Flexible schedule",
    text: "Classes planned around your shifts and workload.",
  },
];

const feeNumber = (fee?: string) =>
  fee ? Number(fee.replace(/[^\d]/g, "")) : NaN;
const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

/** Lowest fee and the set of durations for a group of courses. */
function summarise(courses: Course[]) {
  const fees = courses
    .map((c) => feeNumber(c.fee))
    .filter((n) => !Number.isNaN(n));
  const durations = [...new Set(courses.map((c) => c.duration))];
  return { minFee: fees.length ? Math.min(...fees) : null, durations };
}

export function WilpListing() {
  const cats = getCategories();
  const all = getCourses();
  const { minFee } = summarise(all);

  return (
    <>
      <PageHero
        crumbs={[{ href: wilp.path, label: wilp.label }]}
        eyebrow={wilp.eyebrow}
        title={
          <>
            Earn a recognised qualification{" "}
            <span className="text-gradient">while you work</span>
          </>
        }
        intro={wilp.intro}
        image={pageImages.wilp}
      >
        <Link href="/contact" className="btn-primary group gap-2">
          Get free counselling{" "}
          <span
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            →
          </span>
        </Link>
        <HeroChip>
          <Icon path={icons.layers} className="size-4 text-primary-600" />
          {all.length} programmes · {cats.length} categories
        </HeroChip>
        {minFee && (
          <HeroChip>
            <Icon path={icons.award} className="size-4 text-primary-600" />
            From {inr(minFee)} / year
          </HeroChip>
        )}
      </PageHero>

      {/* Why WILP */}
      <section className="container-page pt-12">
        <ul className="stagger grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {benefits.map((b, i) => (
            <li
              key={b.title}
              style={{ "--i": i } as React.CSSProperties}
              className="group flex gap-4 rounded-2xl border border-primary-100 bg-gradient-to-br from-primary-50/70 to-white p-5"
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 text-white shadow-lg shadow-primary-900/20 transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Icon path={b.icon} className="size-5" />
              </span>
              <div>
                <h2 className="font-bold text-secondary">{b.title}</h2>
                <p className="mt-1 text-sm leading-6 text-slate-600">
                  {b.text}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Programme browser — same categories as the header's WILP menu */}
      <section
        aria-labelledby="programmes-title"
        className="relative isolate overflow-hidden py-16 sm:py-24"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-b from-white via-primary-50/50 to-white"
        />
        <div
          aria-hidden="true"
          className="grid-pattern absolute inset-0 -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        />
        <div className="container-page">
          <div className="reveal mb-10 grid gap-4 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-10">
            <div>
              <p className="flex items-center gap-3 text-sm font-semibold tracking-wide text-primary-600 uppercase">
                <span
                  aria-hidden="true"
                  className="draw-line h-0.5 w-10 rounded-full bg-gradient-to-r from-primary-600 to-orange-400"
                />
                Our programmes
              </p>
              <h2
                id="programmes-title"
                className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-secondary sm:text-4xl lg:text-5xl"
              >
                Choose a programme that fits{" "}
                <span className="text-gradient">your career</span>
              </h2>
            </div>
            <p className="max-w-md leading-7 text-slate-600">
              {cats.length} categories, {all.length} programmes. Pick a category
              to see every programme, its duration, eligibility and yearly fee.
            </p>
          </div>
          <ProgramBrowser
            categories={cats.map((cat) => {
              const courses = getCourses(cat.slug);
              const { minFee: catFee, durations } = summarise(courses);
              return {
                slug: cat.slug,
                title: cat.title,
                description: cat.description,
                href:
                  courses.length === 1
                    ? coursePath(courses[0])
                    : categoryPath(cat),
                image: categoryImages[cat.slug],
                feeFrom: catFee ? `${inr(catFee)} / year` : undefined,
                durations: durations.join(" · "),
                courses: courses.map((c) => ({
                  href: coursePath(c),
                  title: c.title,
                  summary: c.summary,
                  level: c.level,
                  duration: c.duration,
                  mode: c.mode,
                  eligibility: c.eligibility,
                  fee: c.fee,
                })),
              };
            })}
          />
        </div>
      </section>

      <CtaBand
        eyebrow="Need help choosing?"
        title={
          <>
            Not sure which programme is{" "}
            <span className="text-gradient">right for you?</span>
          </>
        }
      />
      <ItemListLd name={wilp.title} courses={all} />
    </>
  );
}

// ── /wilp-program/[category] ───────────────────────────────

export function categoryStaticParams() {
  return getCategories({ includeClosed: true }).map((c) => ({
    category: c.slug,
  }));
}

export function categoryMetadata(slug: string): Metadata {
  const cat = getCategory(slug);
  if (!cat) return {};
  const path = categoryPath(cat);
  const title = `${cat.title} — WILP Programmes`;
  return {
    title,
    description: cat.description,
    alternates: { canonical: path },
    openGraph: { url: path, title, description: cat.description },
    ...(isAdmissionsOpen(cat)
      ? {}
      : { robots: { index: false, follow: true } }),
  };
}

export function CategoryListing({ slug }: { slug: string }) {
  const cat = getCategory(slug);
  if (!cat) notFound();
  if (!isAdmissionsOpen(cat)) {
    return (
      <AdmissionsClosed
        title={cat.title}
        crumbs={[
          { href: wilp.path, label: wilp.label },
          { href: categoryPath(cat), label: cat.title },
        ]}
      />
    );
  }
  const courses = getCourses(cat.slug);
  const { minFee, durations } = summarise(courses);
  const levels = [...new Set(courses.map((c) => c.level))];
  const modes = [...new Set(courses.map((c) => c.mode))];
  const others = getCategories().filter((c) => c.slug !== cat.slug);
  // Job + Degree copy from the category's brief (e.g. mba-marketing.docx), when there is one.
  const doc = getCategoryDoc(cat.slug);
  const cols =
    courses.length >= 3
      ? "lg:grid-cols-3"
      : courses.length === 2
        ? "md:grid-cols-2"
        : "max-w-3xl";

  const facts = [
    {
      icon: icons.layers,
      label: "Specialisations",
      value: String(courses.length),
    },
    ...(minFee
      ? [
          {
            icon: icons.award,
            label: "Fees from",
            value: `${inr(minFee)} / year`,
          },
        ]
      : []),
    { icon: icons.clock, label: "Duration", value: durations.join(" · ") },
    {
      icon: icons.monitor,
      label: "Level & mode",
      value: `${levels.join(" / ")} · ${modes.join(" / ")}`,
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[
          { href: wilp.path, label: wilp.label },
          { href: categoryPath(cat), label: cat.title },
        ]}
        eyebrow={doc ? jobDegree.eyebrow : wilp.eyebrow}
        title={
          doc ? (
            <>
              {doc.heroTitle[0]}{" "}
              <span className="text-gradient">{doc.heroTitle[1]}</span>
            </>
          ) : (
            <>
              {cat.title} <span className="text-gradient">programmes</span>
            </>
          )
        }
        intro={doc ? doc.heroIntro : cat.description}
        image={categoryImages[cat.slug]}
      >
        <Link href="/contact" className="btn-primary group gap-2">
          Get free counselling{" "}
          <span
            className="transition-transform group-hover:translate-x-1"
            aria-hidden="true"
          >
            →
          </span>
        </Link>
        <a href="#programmes" className="btn-secondary">
          View{" "}
          {courses.length === 1
            ? "programme"
            : `${courses.length} specialisations`}
        </a>
      </PageHero>

      {/* Key facts */}
      <section
        aria-label={`${cat.title} at a glance`}
        className="container-page after-hero"
      >
        <dl className="stagger grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-slate-200 bg-slate-200 shadow-xl shadow-slate-900/5 lg:grid-cols-4">
          {facts.map((f, i) => (
            <div
              key={f.label}
              style={{ "--i": i } as React.CSSProperties}
              className="flex items-center gap-4 bg-white p-5 sm:p-6"
            >
              <span className="hidden size-11 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600 sm:grid">
                <Icon path={f.icon} className="size-5" />
              </span>
              <div className="flex min-w-0 flex-col-reverse">
                <dt className="text-xs font-medium text-slate-500 sm:text-sm">
                  {f.label}
                </dt>
                <dd className="font-bold text-secondary sm:text-lg">
                  {f.value}
                </dd>
              </div>
            </div>
          ))}
        </dl>
      </section>

      {doc && (
        <section
          aria-labelledby="about-title"
          className="container-page pt-16 sm:pt-20"
        >
          <div className="grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16">
            <div className="reveal">
              <p className="eyebrow">{jobDegree.eyebrow}</p>
              <p
                id="about-title"
                className="mt-3 font-logo text-4xl leading-tight font-extrabold text-secondary sm:text-5xl"
              >
                {jobDegree.motto.split(" ").map((w, i) => (
                  <span
                    key={w}
                    className={`block ${i % 2 ? "text-gradient" : ""}`}
                  >
                    {w}
                  </span>
                ))}
              </p>
            </div>
            <div className="reveal space-y-4 text-lg leading-8 text-slate-600 lg:border-l lg:border-slate-200 lg:pl-16">
              {doc.about.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Specialisations */}
      <section id="programmes" className="section scroll-mt-20">
        <div className="container-page">
          <div className="max-w-2xl">
            <p className="eyebrow">
              {courses.length === 1
                ? "The programme"
                : "Choose your specialisation"}
            </p>
            <h2 className="heading mt-2">
              {cat.title}{" "}
              <span className="text-gradient">
                {courses.length === 1 ? "at a glance" : "specialisations"}
              </span>
            </h2>
          </div>

          <div className={`stagger mt-10 grid gap-6 ${cols}`}>
            {courses.map((c, i) => (
              <article
                key={c.slug}
                style={{ "--i": i } as React.CSSProperties}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-2xl hover:shadow-primary-900/10"
              >
                {/* Card head */}
                <div className="relative isolate overflow-hidden bg-secondary px-6 pt-6 pb-8 text-white">
                  <div
                    aria-hidden="true"
                    className="absolute -top-12 -right-12 -z-10 size-40 rounded-full bg-primary-600/50 blur-2xl transition duration-500 group-hover:scale-125"
                  />
                  <div className="flex items-center justify-between gap-3">
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur">
                      {c.level}
                    </span>
                    <span
                      aria-hidden="true"
                      className="font-logo text-3xl leading-none font-extrabold text-white/20"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl leading-snug font-bold">
                    <Link
                      href={coursePath(c)}
                      className="transition hover:text-primary-300"
                    >
                      {c.title}
                    </Link>
                  </h3>
                  {c.fee && (
                    <p className="mt-4">
                      <span className="text-3xl font-extrabold">
                        {c.fee.replace(" per year", "")}
                      </span>
                      <span className="text-sm text-slate-300"> / year</span>
                      <span className="mt-0.5 block text-xs text-slate-400">
                        No upfront payment · paid monthly from salary
                      </span>
                    </p>
                  )}
                </div>

                {/* Card body */}
                <div className="flex flex-1 flex-col p-6">
                  <p className="text-sm leading-6 text-slate-600">
                    {c.summary}
                  </p>
                  <dl className="mt-5 space-y-3 text-sm">
                    {[
                      {
                        icon: icons.clock,
                        label: "Duration",
                        value: c.duration,
                      },
                      { icon: icons.monitor, label: "Mode", value: c.mode },
                      {
                        icon: icons.users,
                        label: "Eligibility",
                        value: c.eligibility,
                      },
                    ].map((row) => (
                      <div key={row.label} className="flex gap-3">
                        <Icon
                          path={row.icon}
                          className="mt-0.5 size-4 shrink-0 text-primary-600"
                        />
                        <div>
                          <dt className="sr-only">{row.label}</dt>
                          <dd className="text-slate-700">
                            <span className="font-semibold text-secondary">
                              {row.label}:
                            </span>{" "}
                            {row.value}
                          </dd>
                        </div>
                      </div>
                    ))}
                  </dl>
                  {c.outcomes.length > 0 && (
                    <div className="mt-5 rounded-2xl bg-slate-50 p-4">
                      <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
                        What you&apos;ll learn
                      </p>
                      <ul className="mt-3 space-y-2 text-sm text-slate-700">
                        {c.outcomes.slice(0, 3).map((o) => (
                          <li key={o} className="flex gap-2">
                            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-primary-600 text-white">
                              <Icon path={icons.check} className="size-3" />
                            </span>
                            {o}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div className="mt-6 flex flex-1 items-end gap-3">
                    <Link
                      href={coursePath(c)}
                      className="btn-primary group/btn flex-1 gap-2"
                    >
                      View details
                      <span
                        className="transition-transform group-hover/btn:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </Link>
                    <Link
                      href={`/contact?course=${encodeURIComponent(c.title)}`}
                      className="inline-flex items-center justify-center rounded-lg border border-slate-200 px-4 py-2.5 font-semibold text-secondary transition hover:border-primary-600 hover:text-primary-600"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {doc && (
        <>
          <HowItWorks steps={jobDegree.steps(doc.degree)} />
          <SalaryFees
            degree={doc.degree}
            fee={minFee ? `${inr(minFee)} per year` : undefined}
          />
          <UniversityPartners text={jobDegree.partners.text(doc.degree)} />
        </>
      )}

      {/* Why WILP */}
      {!doc && (
        <section className="relative isolate overflow-hidden bg-secondary py-16 text-white sm:py-20">
          <div
            aria-hidden="true"
            className="absolute -top-32 left-1/4 -z-10 size-96 rounded-full bg-primary-700/30 blur-3xl"
          />
          <div className="container-page">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">
                Why a work-integrated {cat.title}
              </p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
                Study without{" "}
                <span className="text-gradient">pausing your career</span>
              </h2>
            </div>
            <ul className="stagger mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((b, i) => (
                <li
                  key={b.title}
                  style={{ "--i": i } as React.CSSProperties}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-primary-500/50 hover:bg-white/[0.08]"
                >
                  <span className="grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 shadow-lg shadow-black/30 transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                    <Icon path={b.icon} />
                  </span>
                  <h3 className="mt-5 font-bold">{b.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-300">
                    {b.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Other categories */}
      <section className="section">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="heading">
              Explore other <span className="text-gradient">programmes</span>
            </h2>
            <Link
              href={wilp.path}
              className="font-semibold text-primary-600 hover:text-primary-700"
            >
              All WILP programmes →
            </Link>
          </div>
          <div className="stagger mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
            {others.map((o, i) => {
              const oc = getCourses(o.slug);
              const img = categoryImages[o.slug];
              return (
                <Link
                  key={o.slug}
                  href={oc.length === 1 ? coursePath(oc[0]) : categoryPath(o)}
                  style={{ "--i": i % 5 } as React.CSSProperties}
                  className="group relative isolate flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-2xl p-4 text-white shadow-lg transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-900/25"
                >
                  {img && (
                    <Image
                      src={img.src}
                      alt=""
                      fill
                      sizes="(min-width: 1024px) 15rem, 45vw"
                      className="-z-20 object-cover transition duration-700 group-hover:scale-110"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-gradient-to-t from-secondary/90 via-secondary/30 to-transparent transition duration-500 group-hover:from-primary-950/95"
                  />
                  <span className="text-lg font-bold">{o.title}</span>
                  <span className="text-xs text-slate-300">
                    {oc.length} {oc.length === 1 ? "programme" : "programmes"} →
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Need help choosing?"
        title={
          <>
            Not sure which {cat.title} programme is{" "}
            <span className="text-gradient">right for you?</span>
          </>
        }
      />
      <ItemListLd name={`${cat.title} programmes`} courses={courses} />
    </>
  );
}
