import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "./CtaBand";
import { Icon, icons } from "./Icon";
import { HeroChip, PageHero } from "./PageHero";
import { categoryImages, degreeImages, diplomaImages, mswImages } from "@/lib/images";
import { JsonLd } from "./JsonLd";
import {
  categoryPath,
  coursePath,
  getCategory,
  getCourse,
  getCourses,
  isAdmissionsOpen,
  wilp,
} from "@/lib/content";
import { absoluteUrl, siteConfig } from "@/lib/site";
import { getCourseDoc, jobDegree, type CourseDoc } from "@/lib/jobDegree";
import {
  HowItWorks,
  SalaryFees,
  UniversityPartners,
} from "./JobDegreeSections";
import { getDiplomaDoc } from "@/lib/jobDiploma";
import {
  DiplomaArticle,
  DiplomaFaqs,
  PartnershipModel,
} from "./JobDiplomaSections";
import { getMswDoc } from "@/lib/jobMsw";
import { MswArticle } from "./JobMswSections";
import { AdmissionsClosed } from "./AdmissionsClosed";

export function courseStaticParams() {
  return getCourses(undefined, { includeClosed: true }).map((c) => ({
    category: c.category,
    course: c.slug,
  }));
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
    ...(isAdmissionsOpen(getCategory(c.category))
      ? {}
      : { robots: { index: false, follow: true } }),
  };
}

export function CourseDetail({
  category,
  slug,
}: {
  category: string;
  slug: string;
}) {
  const c = getCourse(category, slug);
  const cat = getCategory(category);
  if (!c || !cat) notFound();
  const path = coursePath(c);
  if (!isAdmissionsOpen(cat)) {
    return (
      <AdmissionsClosed
        title={c.title}
        crumbs={[
          { href: wilp.path, label: wilp.label },
          { href: categoryPath(cat), label: cat.title },
          { href: path, label: c.title },
        ]}
      />
    );
  }
  const siblings = getCourses(cat.slug).length > 1;
  // Job + Degree copy from the course brief (e.g. mba-marketing.docx), when there is one.
  const doc = getCourseDoc(cat.slug, c.slug);
  // Job + Diploma copy (elect.docx) for Polytechnic courses.
  const diploma = getDiplomaDoc(cat.slug, c.slug);
  // Job + Degree copy for MSW (MSW wilp.docx).
  const msw = getMswDoc(cat.slug, c.slug);
  const hero = doc ?? diploma ?? msw;
  const earnings = (diploma ?? msw)?.earnings;
  const photos = diplomaImages[`${cat.slug}/${c.slug}`];
  const degreePhotos = degreeImages[`${cat.slug}/${c.slug}`];

  return (
    <>
      <PageHero
        crumbs={[
          { href: wilp.path, label: wilp.label },
          ...(siblings ? [{ href: categoryPath(cat), label: cat.title }] : []),
          { href: path, label: c.title },
        ]}
        eyebrow={
          hero
            ? `${diploma ? diploma.eyebrow : jobDegree.eyebrow} · ${cat.title}`
            : `${wilp.label} · ${cat.title}`
        }
        title={
          hero ? (
            <>
              {hero.heroTitle[0]}{" "}
              <span className="text-gradient">{hero.heroTitle[1]}</span>
            </>
          ) : (
            c.title
          )
        }
        intro={hero ? hero.heroIntro : c.summary}
        image={
          (photos ?? degreePhotos)?.hero ??
          (msw ? mswImages.hero : categoryImages[cat.slug])
        }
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

      <div className="container-page after-hero grid gap-10 pb-16 lg:grid-cols-3">
        {doc ? (
          <DocArticle
            doc={doc}
            title={c.title}
            eligibility={c.eligibility}
            careersPhoto={degreePhotos?.careers}
          />
        ) : diploma ? (
          <DiplomaArticle doc={diploma} photos={photos} />
        ) : msw ? (
          <MswArticle doc={msw} />
        ) : (
          <article className="space-y-14 lg:col-span-2">
            <section>
              <h2 className="text-2xl font-bold text-secondary">Overview</h2>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                {c.description}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-secondary">
                What you&apos;ll <span className="text-gradient">learn</span>
              </h2>
              <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                {c.outcomes.map((o) => (
                  <li
                    key={o}
                    className="reveal group flex gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md"
                  >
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
                      <h3 className="font-semibold text-secondary">
                        {m.title}
                      </h3>
                      <ul className="mt-3 flex flex-wrap gap-2">
                        {m.topics.map((t) => (
                          <li
                            key={t}
                            className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600"
                          >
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
                <h2 className="text-xl font-bold text-secondary">
                  Eligibility
                </h2>
                <p className="mt-2 leading-7 text-slate-700">{c.eligibility}</p>
              </div>
            </section>
          </article>
        )}

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
            <div className="bg-animated relative isolate p-6 text-white">
              <div
                aria-hidden="true"
                className="grid-pattern -z-10 opacity-30"
              />
              <p className="text-sm text-primary-100">Programme type</p>
              <p className="text-2xl font-extrabold">{c.level}</p>
            </div>
            <div className="p-6">
              <dl className="space-y-3 text-sm">
                {[
                  [icons.clock, "Duration", c.duration],
                  [icons.monitor, "Mode", c.mode],
                  [icons.briefcase, "Format", "Work integrated"],
                  ...(earnings
                    ? [[icons.trend, "Earnings", earnings]]
                    : []),
                  [icons.file, "Fee", c.fee ?? "On request"],
                ].map(([icon, k, v]) => (
                  <div
                    key={k}
                    className="flex items-center justify-between gap-4 border-b border-slate-100 pb-3"
                  >
                    <dt className="flex items-center gap-2 text-slate-500">
                      <Icon path={icon} className="size-4 text-primary-600" />
                      {k}
                    </dt>
                    <dd className="text-right font-semibold text-secondary">
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
              {c.fee && (
                <p className="mt-4 flex gap-2 rounded-xl bg-emerald-50 p-3 text-xs leading-5 text-emerald-800">
                  <Icon path={icons.check} className="mt-0.5 size-4 shrink-0" />
                  No upfront payment — fees are paid as monthly deductions from
                  your salary.
                </p>
              )}
              <Link
                href={`/contact?course=${encodeURIComponent(c.title)}`}
                className="btn-primary group mt-6 w-full gap-2 py-3"
              >
                Enquire / Enrol now{" "}
                <span
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
              <Link
                href={siblings ? categoryPath(cat) : wilp.path}
                className="btn-secondary mt-3 w-full"
              >
                {siblings
                  ? `View all ${cat.title} programmes`
                  : "View all WILP programmes"}
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {doc && (
        <>
          <HowItWorks steps={jobDegree.steps(doc.degree)} />
          <SalaryFees degree={doc.degree} fee={c.fee} />
          <UniversityPartners text={jobDegree.partners.text(doc.degree)} />
        </>
      )}

      {msw && (
        <>
          <HowItWorks steps={msw.steps} intro={msw.stepsIntro} />
          <UniversityPartners text={msw.universities} />
        </>
      )}

      {diploma && (
        <>
          <HowItWorks
            steps={diploma.steps}
            program={diploma.eyebrow}
            intro={diploma.stepsIntro}
          />
          <PartnershipModel doc={diploma} />
          <DiplomaFaqs faqs={diploma.faqs} />
        </>
      )}

      {hero ? (
        <CtaBand
          eyebrow={hero.closing.title}
          title={
            <>
              {hero.closing.question.replace(/\?$/, "")}
              <span className="text-gradient">?</span>
            </>
          }
          text={hero.closing.text}
        />
      ) : (
        <CtaBand />
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: c.title,
          description: c.description,
          url: absoluteUrl(path),
          educationalLevel: c.level,
          coursePrerequisites: c.eligibility,
          provider: {
            "@type": "EducationalOrganization",
            name: siteConfig.name,
            sameAs: siteConfig.url,
          },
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

/** Small section heading used in the course page's main column. */
function H2({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2
      id={id}
      className="scroll-mt-28 text-2xl font-bold tracking-tight text-secondary sm:text-3xl"
    >
      {children}
    </h2>
  );
}

/** Main column for a course with a Job + Degree brief (see lib/jobDegree.ts). */
function DocArticle({
  doc,
  title,
  eligibility,
  careersPhoto,
}: {
  doc: CourseDoc;
  title: string;
  eligibility: string;
  careersPhoto?: { src: string; alt: string };
}) {
  return (
    <article className="space-y-16 lg:col-span-2">
      {/* Intro + overview */}
      <section className="space-y-5">
        <p className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-1.5 text-sm font-semibold text-primary-700 ring-1 ring-primary-100">
          <Icon path={icons.rocket} className="size-4" />
          {jobDegree.motto}
        </p>
        {doc.intro.map((t) => (
          <p key={t} className="text-lg leading-8 text-slate-600">
            {t}
          </p>
        ))}
        <div className="reveal relative isolate mt-8 overflow-hidden rounded-3xl bg-secondary p-6 text-white sm:p-8">
          <div
            aria-hidden="true"
            className="absolute -top-20 -right-20 -z-10 size-64 rounded-full bg-primary-600/40 blur-3xl"
          />
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {doc.overview.title.replace(/ successful career$/, "")}{" "}
            <span className="text-gradient">successful career</span>
          </h2>
          <div className="mt-4 space-y-3 leading-7 text-slate-300">
            {doc.overview.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Key highlights */}
      <section>
        <H2>
          Key programme <span className="text-gradient">highlights</span>
        </H2>
        <ul className="stagger mt-6 grid gap-3 sm:grid-cols-2">
          {doc.highlights.map((h, i) => (
            <li
              key={h}
              style={{ "--i": i % 2 } as React.CSSProperties}
              className="group flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-200 hover:shadow-md"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-50 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">
                <Icon path={icons.check} className="size-4" />
              </span>
              <span className="pt-0.5">{h}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Why choose */}
      <section>
        <H2>
          Why choose {title} through{" "}
          <span className="text-gradient">MySkillsversity?</span>
        </H2>
        <ol className="stagger mt-6 grid gap-4 sm:grid-cols-2">
          {doc.why.map((w, i) => (
            <li
              key={w.title}
              style={{ "--i": i % 2 } as React.CSSProperties}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-4 left-0 w-1 origin-center scale-y-0 rounded-r-full bg-gradient-to-b from-primary-600 to-orange-400 transition-transform duration-300 group-hover:scale-y-100"
              />
              <span className="font-logo text-3xl leading-none font-extrabold text-primary-100 transition group-hover:text-primary-300">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-bold text-secondary">{w.title}</h3>
              <p className="mt-1 text-sm leading-6 text-slate-600">{w.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* What you'll learn */}
      <section>
        <H2>
          What will you <span className="text-gradient">learn?</span>
        </H2>
        <p className="mt-3 leading-7 text-slate-600">{doc.learning.intro}</p>
        <ul className="stagger mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {doc.learning.areas.map((a, i) => (
            <li
              key={a}
              style={{ "--i": i % 3 } as React.CSSProperties}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-4 py-3 text-sm font-semibold text-secondary transition hover:border-primary-200 hover:from-primary-50 hover:to-white"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-600/10 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">
                <Icon path={icons.book} className="size-4" />
              </span>
              {a}
            </li>
          ))}
        </ul>
        <p className="mt-4 flex gap-2 text-sm text-slate-500">
          <Icon
            path={icons.file}
            className="mt-0.5 size-4 shrink-0 text-primary-500"
          />
          {doc.learning.note}
        </p>
      </section>

      {/* Careers */}
      <section>
        <H2>
          Career opportunities after{" "}
          <span className="text-gradient">{title}</span>
        </H2>
        <p className="mt-3 leading-7 text-slate-600">{doc.careers.intro}</p>
        {careersPhoto && (
          <div className="reveal relative mt-6 aspect-[2/1] overflow-hidden rounded-3xl shadow-lg shadow-primary-900/10">
            <Image
              src={careersPhoto.src}
              alt={careersPhoto.alt}
              fill
              sizes="(min-width: 1024px) 50rem, 100vw"
              className="object-cover"
            />
          </div>
        )}
        <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Industries
          </p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {doc.careers.industries.map((ind) => (
              <li
                key={ind}
                className="rounded-full bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 ring-1 ring-primary-100"
              >
                {ind}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Roles
          </p>
          <ul className="mt-3 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {doc.careers.roles.map((r) => (
              <li key={r} className="flex items-center gap-2.5 text-slate-700">
                <Icon
                  path={icons.briefcase}
                  className="size-4 shrink-0 text-primary-600"
                />
                {r}
              </li>
            ))}
          </ul>
          <p className="mt-6 flex gap-3 rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
            <Icon
              path={icons.trend}
              className="mt-0.5 size-5 shrink-0 text-emerald-600"
            />
            {doc.careers.progression}
          </p>
        </div>
      </section>

      {/* Who can apply */}
      <section className="reveal rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50/80 to-white p-6 sm:p-8">
        <div className="flex items-center gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white text-primary-600 shadow-sm">
            <Icon path={icons.users} />
          </span>
          <H2>
            Who can <span className="text-gradient">apply?</span>
          </H2>
        </div>
        <p className="mt-4 leading-7 text-slate-700">{doc.whoCanApply.intro}</p>
        <ul className="mt-4 space-y-2.5">
          {doc.whoCanApply.points.map((pt) => (
            <li key={pt} className="flex gap-3 text-slate-700">
              <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-primary-600 text-white">
                <Icon path={icons.check} className="size-3" />
              </span>
              {pt}
            </li>
          ))}
        </ul>
        <p className="mt-5 text-sm text-slate-600">
          <span className="font-semibold text-secondary">Eligibility:</span>{" "}
          {eligibility} {doc.whoCanApply.note}
        </p>
      </section>
    </article>
  );
}
