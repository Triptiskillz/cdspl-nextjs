import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Backdrop } from "@/components/Backdrop";
import { CountUp } from "@/components/CountUp";
import { categoryPath, coursePath, getCategories, getCourses, wilp } from "@/lib/content";
import { morePages } from "@/lib/pages";
import { industries, recruiters, siteConfig, siteStats, universityPartners } from "@/lib/site";
import { categoryImages, images } from "@/lib/images";
import { Tilt } from "@/components/Tilt";
import { Icon, icons } from "@/components/Icon";
import { delay } from "@/lib/motion";
import type { CSSProperties } from "react";

/** Index for `.stagger` children: style={idx(i)} */
const idx = (i: number) => ({ "--i": i }) as CSSProperties;

const stats = siteStats;

const pillars = [
  {
    href: wilp.path,
    title: "WILP Programmes",
    text: "Polytechnic, B-Tech, BBA and MBA programmes — earn a monthly salary while you study.",
    cta: "Explore programmes",
    image: images.classroom,
    icon: "cap",
  },
  {
    href: morePages["talent-hiring-solutions"].path,
    title: "Talent Hiring Solutions",
    text: "Hire trained talent or upskill your workforce with work-integrated learning.",
    cta: "Hire from us",
    image: images.employer,
    icon: "briefcase",
  },
  {
    href: morePages["campus-connect"].path,
    title: "Campus Connect",
    text: "Industry training, placement drives and career guidance for institutions.",
    cta: "Partner with us",
    image: images.campus,
    icon: "building",
  },
] as const;

const faqs = [
  {
    q: "What is a Work Integrated Learning Programme (WILP)?",
    a: "WILP lets working professionals earn a recognised diploma or degree without leaving their job, by combining flexible academic learning with real workplace experience.",
  },
  {
    q: "Which WILP programmes do you offer?",
    a: "Polytechnic diplomas (Mechanical, Electrical, Electronics), B-Tech (Mechanical, Electrical, Electronics), BBA and MBA (HR and Marketing), offered with UGC-recognised and UGC/AICTE-approved university partners.",
  },
  {
    q: "How much do the programmes cost, and how do I pay?",
    a: "Annual fees are ₹45,000 for Polytechnic and BBA, ₹48,000 for MBA and ₹70,000 for B-Tech. There is no upfront payment — fees are paid as monthly deductions from your salary.",
  },
  {
    q: "Who is eligible?",
    a: "Polytechnic: 10th, 12th or ITI pass. B-Tech: 12th pass (Science) or diploma. BBA: 12th pass. MBA: graduate in any stream. Age 18–30 (18–35 for MBA).",
  },
  {
    q: "Can I study while working full time?",
    a: "Yes. Classes are scheduled around your working hours and projects are built around your workplace.",
  },
  {
    q: "Are scholarships available?",
    a: "Yes. We offer merit and need-based scholarships — see our Scholarship Program page for details.",
  },
];

const reasons = [
  { icon: icons.briefcase, title: "Learn & earn", text: "Keep earning a monthly salary while you study — no career break." },
  { icon: icons.award, title: "Recognised degrees", text: "Study with UGC-recognised and UGC/AICTE-approved university partners." },
  { icon: icons.clock, title: "Flexible schedule", text: "Live and recorded classes planned around your shifts and workload." },
  { icon: icons.users, title: "Placement support", text: "Connections with leading recruiters across 14 industries — from IT and e-commerce to BFSI." },
];

const steps = [
  { icon: icons.search, title: "Choose a programme", text: "Browse diplomas and degrees that fit your career goals." },
  { icon: icons.chat, title: "Talk to a counsellor", text: "Get free guidance on eligibility, fees and scholarships." },
  { icon: icons.book, title: "Enrol & start learning", text: "Join live classes and apply what you learn at work." },
  { icon: icons.rocket, title: "Grow your career", text: "Graduate with a recognised degree and step into bigger roles." },
];


function WhyChooseUs() {
  return (
    <section className="section overflow-hidden">
      <div className="container-page grid items-center gap-14 lg:grid-cols-2">
        <div className="reveal relative">
          <div className="reveal-clip relative aspect-[4/5] overflow-hidden rounded-3xl shadow-2xl shadow-primary-900/20 sm:aspect-[4/3] lg:aspect-[4/5]">
            <Image
              src={images.why.src}
              alt={images.why.alt}
              fill
              sizes="(min-width: 1024px) 40rem, 100vw"
              className="object-cover transition duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/70 via-transparent to-transparent" />
            <p className="absolute bottom-6 left-6 right-6 text-lg font-semibold text-white">
              “Learning that fits around your work — not the other way round.”
            </p>
          </div>
          <div className="absolute -top-6 -right-4 hidden rounded-2xl bg-white p-5 shadow-xl sm:block" style={{ animation: "float 8s ease-in-out infinite" }}>
            <p className="text-3xl font-extrabold text-primary-600">
              <CountUp value="500+" />
            </p>
            <p className="text-sm text-slate-500">College tie-ups</p>
          </div>
          <div aria-hidden="true" className="absolute -bottom-6 -left-6 -z-10 size-40 rounded-3xl bg-primary-100" />
        </div>
        <div>
          <p className="eyebrow">Why choose us</p>
          <h2 className="heading mt-2">
            Built for people who <span className="text-gradient">can&apos;t pause their careers</span>
          </h2>
          <p className="reveal mt-4 text-lg text-slate-600">
            We combine university-recognised programmes with workplace learning, so every class moves your career forward.
          </p>
          <div className="stagger mt-8 grid gap-5 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <div key={r.title} style={idx(i)} className="group flex gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary-50 text-primary-600 transition duration-300 group-hover:-rotate-6 group-hover:bg-primary-600 group-hover:text-white">
                  <Icon path={r.icon} />
                </span>
                <div>
                  <h3 className="font-semibold text-secondary">{r.title}</h3>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{r.text}</p>
                </div>
              </div>
            ))}
          </div>
          <Link href="/about" className="btn-primary group mt-10 gap-2">
            More about us <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="section relative isolate overflow-hidden bg-secondary text-white">
      <Image src={images.classroom.src} alt="" fill sizes="100vw" className="-z-20 object-cover opacity-15" />
      <Backdrop dark />
      <div className="container-page">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">How it works</p>
          <h2 className="reveal mt-2 text-3xl font-bold tracking-tight sm:text-4xl">Four steps to your <span className="text-gradient">degree</span></h2>
        </div>
        <div className="relative mt-14">
        <div aria-hidden="true" className="draw-line absolute top-8 right-[12%] left-[12%] hidden h-0.5 bg-gradient-to-r from-primary-600/0 via-primary-400 to-primary-600/0 lg:block" />
        <ol className="stagger relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((st, i) => (
            <li key={st.title} style={idx(i)} className="group relative text-center">
              <span className="relative mx-auto grid size-16 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-800 shadow-lg shadow-primary-600/40 transition duration-300 group-hover:-translate-y-1 group-hover:rotate-6">
                <Icon path={st.icon} />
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
      </div>
    </section>
  );
}

function Partners() {
  // Recruiters split into three columns that scroll vertically (middle one in reverse).
  const cols = [0, 1, 2].map((c) => recruiters.filter((_, i) => i % 3 === c));
  const facts = [
    { value: universityPartners.length, label: "University partners" },
    { value: `${recruiters.length}+`, label: "Hiring partners" },
    { value: industries.length, label: "Industries" },
  ];

  return (
    <section className="section relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-2/3 bg-gradient-to-b from-primary-50/70 to-transparent" />
      <div className="container-page">
        {/* Header: heading left, intro + quick facts right */}
        <div className="grid gap-8 lg:grid-cols-2 lg:items-end">
          <div>
            <p className="eyebrow">Our partners</p>
            <h2 className="heading mt-2">
              Backed by <span className="text-gradient">universities &amp; recruiters</span>
            </h2>
          </div>
          <div>
            <p className="reveal text-slate-600">
              Our WILP programmes are delivered with UGC-recognised and UGC/AICTE-approved universities, and our learners are
              hired by leading companies.
            </p>
            <dl className="stagger mt-6 grid grid-cols-3 gap-3">
              {facts.map((f, i) => (
                <div key={f.label} style={idx(i)} className="flex flex-col-reverse rounded-2xl border border-primary-100 bg-white px-4 py-3 shadow-sm">
                  <dt className="text-xs font-medium text-slate-500 sm:text-sm">{f.label}</dt>
                  <dd className="text-2xl font-extrabold text-primary-600 sm:text-3xl">
                    <CountUp value={String(f.value)} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {/* University partners */}
          <div className="reveal flex flex-col rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-primary-50 text-primary-600">
                <Icon path={icons.cap} />
              </span>
              <div>
                <h3 className="font-bold text-secondary">University partners</h3>
                <p className="text-sm text-slate-500">Recognised degrees and diplomas</p>
              </div>
            </div>
            <ul className="stagger mt-6 grid flex-1 auto-rows-fr grid-cols-2 gap-4">
              {universityPartners.map((u, i) => (
                <li
                  key={u.name}
                  style={idx(i % 2)}
                  className="group relative flex flex-col items-center justify-center rounded-2xl border border-slate-100 bg-slate-50/70 p-4 text-center transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-lg hover:shadow-primary-900/10"
                >
                  <span className="relative block h-20 w-full sm:h-24">
                    <Image
                      src={u.logo}
                      alt={`${u.name} logo`}
                      fill
                      sizes="(min-width: 1024px) 14rem, 40vw"
                      className="object-contain mix-blend-multiply transition duration-500 group-hover:scale-105"
                    />
                  </span>
                  <span className="mt-3 text-sm font-semibold text-secondary transition group-hover:text-primary-700">{u.name}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Recruiters */}
          <div className="reveal relative isolate flex flex-col overflow-hidden rounded-3xl bg-secondary p-6 text-white shadow-2xl shadow-slate-900/20 sm:p-8">
            <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-72 rounded-full bg-primary-600/40 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -left-24 -z-10 size-72 rounded-full bg-orange-500/15 blur-3xl" />
            <div className="flex items-center gap-3">
              <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 shadow-lg shadow-black/30">
                <Icon path={icons.briefcase} />
              </span>
              <div>
                <h3 className="font-bold">Our candidates are hired by</h3>
                <p className="text-sm text-slate-400">Leading brands across {industries.length} industries</p>
              </div>
            </div>

            <p className="sr-only">{recruiters.join(", ")}</p>
            <div aria-hidden="true" className="marquee-y mt-6 grid h-72 grid-cols-3 gap-3 overflow-hidden">
              {cols.map((col, c) => (
                <div key={c} className={`marquee-y-track ${c === 1 ? "marquee-reverse" : ""}`} style={{ animationDuration: `${22 + c * 4}s` }}>
                  {[0, 1].map((copy) => (
                    <ul key={copy} className="flex flex-col gap-3 pb-3">
                      {col.map((r) => (
                        <li
                          key={r}
                          className="grid h-16 place-items-center rounded-xl border border-white/10 bg-white/[0.04] px-2 text-center text-sm font-bold tracking-tight text-white/85 transition hover:border-primary-400/60 hover:bg-primary-600 hover:text-white sm:text-base"
                        >
                          {r}
                        </li>
                      ))}
                    </ul>
                  ))}
                </div>
              ))}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-6">
              {industries.map((ind) => (
                <li key={ind} className="rounded-full border border-white/15 px-3 py-1 text-xs font-medium text-slate-300">
                  {ind}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Big outlined motto that slides sideways as you scroll past. */
function MottoBand() {
  const words = siteConfig.motto.split("·").map((w) => w.trim());
  const row = Array.from({ length: 4 }, () => words).flat();
  return (
    <section aria-hidden="true" className="overflow-hidden py-10 select-none sm:py-14">
      {[0, 1].map((line) => (
        <div
          key={line}
          className={`${line ? "scroll-x-reverse -ml-[25%]" : "scroll-x"} flex gap-8 text-6xl leading-[1.15] font-extrabold tracking-tight whitespace-nowrap sm:text-8xl`}
        >
          {row.map((w, i) => (
            <span key={i} className="flex items-center gap-8">
              <span className={(i + line) % 3 === 0 ? "text-gradient" : "text-outline"}>{w}</span>
              <span className="size-3 rounded-full bg-primary-500 sm:size-4" />
            </span>
          ))}
        </div>
      ))}
    </section>
  );
}

function CategoryGrid() {
  return (
    <section className="section">
      <div className="container-page">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">{wilp.eyebrow}</p>
            <h2 className="heading mt-2">
              Choose your <span className="text-gradient">programme</span>
            </h2>
          </div>
          <Link href={wilp.path} className="font-semibold text-primary-600 hover:text-primary-700">
            View all programmes →
          </Link>
        </div>
        <div className="stagger mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {getCategories().map((cat, i) => {
            const courses = getCourses(cat.slug);
            const href = courses.length === 1 ? coursePath(courses[0]) : categoryPath(cat);
            const img = categoryImages[cat.slug];
            return (
              <Link
                key={cat.slug}
                href={href}
                style={idx(i % 3)}
                className="group relative isolate flex aspect-[4/3] flex-col justify-end overflow-hidden rounded-3xl p-6 text-white shadow-lg transition duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary-900/30"
              >
                {img && (
                  <Image
                    src={img.src}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 26rem, (min-width: 640px) 50vw, 100vw"
                    className="-z-20 object-cover transition duration-700 group-hover:scale-110"
                  />
                )}
                <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-secondary/90 via-secondary/40 to-transparent transition duration-500 group-hover:from-primary-950/95 group-hover:via-primary-900/60" />
                <span className="absolute top-5 left-5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
                  {courses.length} {courses.length === 1 ? "programme" : "programmes"}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute top-5 right-5 grid size-10 place-items-center rounded-full bg-white text-primary-600 opacity-0 transition duration-500 group-hover:rotate-0 group-hover:opacity-100 -rotate-45"
                >
                  →
                </span>
                <h3 className="text-2xl font-bold">{cat.title}</h3>
                <p className="mt-1 line-clamp-2 text-sm leading-6 text-slate-200 transition-all duration-500 group-hover:text-white">
                  {cat.description}
                </p>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="section relative isolate overflow-hidden bg-gradient-to-b from-white via-primary-50/40 to-white">
      <div aria-hidden="true" className="blob -top-20 -right-24 -z-10 size-96 bg-primary-200/40" />
      <div className="container-page grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-16">
        {/* Intro + help card */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">FAQ</p>
          <h2 className="heading mt-2">
            Questions? <span className="text-gradient">We&apos;ve got answers</span>
          </h2>
          <p className="reveal mt-4 text-lg leading-8 text-slate-600">
            Everything you need to know about our Work Integrated Learning Programmes — fees, eligibility and how studying
            while working actually works.
          </p>

          <div className="reveal relative isolate mt-8 overflow-hidden rounded-3xl bg-secondary p-6 text-white shadow-2xl shadow-slate-900/20 sm:p-8">
            <div aria-hidden="true" className="absolute -top-16 -right-16 -z-10 size-48 rounded-full bg-primary-600/50 blur-2xl" />
            <span className="grid size-12 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-800 shadow-lg shadow-black/30">
              <Icon path={icons.chat} />
            </span>
            <h3 className="mt-5 text-xl font-bold">Still have questions?</h3>
            <p className="mt-2 text-sm leading-6 text-slate-300">
              Our counsellors will help you pick the right programme — free of charge.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link href="/contact" className="btn-primary group gap-2">
                Ask a counsellor
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
              <a
                href={`tel:${siteConfig.phoneHref}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 font-semibold transition hover:border-white hover:bg-white hover:text-secondary"
              >
                <Icon path={icons.phone} className="size-4" />
                {siteConfig.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Accordion */}
        <div className="stagger space-y-4">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              style={idx(i % 3)}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:border-primary-200 hover:shadow-lg hover:shadow-primary-900/5 open:border-primary-200 open:shadow-xl open:shadow-primary-900/10"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-primary-600 to-orange-400 transition-transform duration-500 group-open:scale-y-100"
              />
              <summary className="flex cursor-pointer list-none items-center gap-4 p-5 sm:p-6 [&::-webkit-details-marker]:hidden">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary-50 text-sm font-bold text-primary-600 transition duration-300 group-open:bg-primary-600 group-open:text-white">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-semibold text-secondary transition group-hover:text-primary-700 sm:text-lg">{f.q}</span>
                <span
                  aria-hidden="true"
                  className="relative grid size-8 shrink-0 place-items-center rounded-full border border-slate-200 text-primary-600 transition duration-300 group-open:rotate-180 group-open:border-primary-600 group-open:bg-primary-600 group-open:text-white"
                >
                  <span className="absolute h-0.5 w-3 rounded-full bg-current" />
                  <span className="absolute h-3 w-0.5 rounded-full bg-current transition duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="pr-6 pb-6 pl-[4.75rem] leading-7 text-slate-600 sm:pr-8 sm:pl-[5.25rem]">{f.a}</p>
            </details>
          ))}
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

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-primary-50 to-white">
        <Backdrop />
        <div className="container-page grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:pb-32">
          <div>
            <p className="animate-in inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/70 px-3 py-1 text-sm font-semibold text-primary-700 backdrop-blur">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary-500 opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-primary-600" />
              </span>
              {siteConfig.tagline}
            </p>
            <h1
              className="mt-5 text-4xl font-extrabold tracking-tight text-secondary sm:text-5xl lg:text-7xl"
            >
              <span className="sr-only">Learn while you earn.</span>
              <span aria-hidden="true">
                {["Learn", "while", "you"].map((w, i) => (
                  <span key={w} className="word-in mr-[0.25em]" style={delay(120 + i * 110)}>
                    {w}
                  </span>
                ))}
              </span>
              <span className="word-in" style={delay(470)} aria-hidden="true">
              <span className="word-rotate">
                <span><span className="text-gradient">earn.</span></span>
                <span><span className="text-gradient">grow.</span></span>
                <span><span className="text-gradient">lead.</span></span>
              </span>
              </span>
            </h1>
            <p
              className="animate-in mt-6 max-w-xl text-lg leading-8 text-slate-600"
              style={delay(550)}
            >
              {siteConfig.description}
            </p>
            <div
              className="animate-in mt-8 flex flex-col gap-3 sm:flex-row"
              style={delay(650)}
            >
              <Link href={wilp.path} className="btn-primary group gap-2">
                Explore WILP programmes
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
              </Link>
              <Link href={morePages["talent-hiring-solutions"].path} className="btn-secondary">
                I&apos;m an employer
              </Link>
            </div>
          </div>
          <div className="animate-in relative mx-auto w-full max-w-lg lg:max-w-none" style={delay(350)}>
            <div aria-hidden="true" className="orbit pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[115%] -translate-x-1/2 -translate-y-1/2">
              <span />
            </div>
            <div className="parallax">
            <Tilt>
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-primary-900/25 ring-1 ring-white/50">
              <Image
                src={images.hero.src}
                alt={images.hero.alt}
                fill
                priority
                sizes="(min-width: 1024px) 40rem, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/30 to-transparent" />
            </div>
            <div className="absolute -bottom-10 -left-4 hidden w-40 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:block lg:-left-10">
              <div className="relative aspect-square">
                <Image src={images.heroSecondary.src} alt={images.heroSecondary.alt} fill sizes="10rem" className="object-cover" />
              </div>
            </div>
            <div
              className="absolute -top-5 -right-3 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-md"
              style={{ animation: "float 7s ease-in-out infinite" }}
            >
              <span className="grid size-10 place-items-center rounded-xl bg-primary-600 text-white">
                <Icon path={icons.award} />
              </span>
              <div>
                <p className="text-lg leading-tight font-extrabold text-secondary">UGC / AICTE</p>
                <p className="text-xs text-slate-500">approved university partners</p>
              </div>
            </div>
            <div
              className="absolute right-6 -bottom-6 flex items-center gap-3 rounded-2xl border border-white/60 bg-white/80 px-4 py-3 shadow-xl backdrop-blur-md"
              style={{ animation: "float 9s ease-in-out -3s infinite" }}
            >
              <div className="flex -space-x-2">
                {universityPartners.slice(0, 3).map((u) => (
                  <span key={u.name} className="relative size-8 overflow-hidden rounded-full bg-white ring-2 ring-white">
                    <Image src={u.logo} alt="" fill sizes="32px" className="object-contain p-0.5" />
                  </span>
                ))}
              </div>
              <div>
                <p className="text-sm leading-tight font-bold text-secondary">500+ colleges</p>
                <p className="text-xs text-slate-500">partner with us</p>
              </div>
            </div>
            </Tilt>
            </div>
          </div>
        </div>
        <a
          href="#programmes"
          aria-label="Scroll to programmes"
          className="animate-in scroll-cue absolute bottom-6 left-1/2 hidden h-10 w-6 -translate-x-1/2 justify-center rounded-full border-2 border-slate-300 pt-2 transition hover:border-primary-500 lg:flex"
          style={delay(900)}
        >
          <span className="block size-1.5 rounded-full bg-primary-600" />
        </a>
      </section>

      {/* Programme marquee */}
      <section id="programmes" aria-label="Programmes we offer" className="scroll-mt-20 border-y border-slate-200 bg-white py-5">
        <div className="marquee overflow-hidden">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">
                {getCourses().map((c) => (
                  <li key={c.slug} className="flex items-center gap-8 px-4 text-lg font-semibold whitespace-nowrap text-slate-400">
                    <span className="transition hover:text-primary-600">{c.title}</span>
                    <span className="size-1.5 rounded-full bg-primary-300" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative z-10 -mb-10 pt-14 sm:pt-16">
        <div className="container-page">
          <dl className="reveal bg-animated relative isolate grid grid-cols-2 overflow-hidden rounded-3xl text-white shadow-2xl shadow-primary-900/30 lg:grid-cols-4">
            <div aria-hidden="true" className="grid-pattern -z-10 opacity-25" />
            {stats.map((st, i) => (
              <div
                key={st.label}
                className={`group flex items-center gap-4 p-6 sm:p-8 ${i % 2 === 1 ? "border-l border-white/15" : ""} ${
                  i >= 2 ? "border-t border-white/15 lg:border-t-0" : ""
                } ${i === 2 ? "lg:border-l" : ""}`}
              >
                <span className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-white/15 ring-1 ring-white/25 backdrop-blur transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-white group-hover:text-primary-600 sm:grid">
                  <Icon path={icons[st.icon]} />
                </span>
                <div className="flex flex-col-reverse">
                  <dt className="text-sm text-primary-100">{st.label}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                    <CountUp value={st.value} />
                  </dd>
                </div>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* What we do */}
      <section className="section bg-slate-50 pt-24 sm:pt-28">
        <div className="container-page">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">What we do</p>
              <h2 className="heading mt-2">
                One partner for <span className="text-gradient">learners and employers</span>
              </h2>
            </div>
            <p className="reveal max-w-md text-slate-600">
              From recognised degrees to job-ready talent — we connect education, skills and industry in one place.
            </p>
          </div>
          <div className="stagger mt-12 grid gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <Link
                key={p.href}
                href={p.href}
                style={idx(i)}
                className="card group flex flex-col overflow-hidden p-0"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes="(min-width: 768px) 26rem, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-secondary/60 to-transparent" />
                </div>
                <div className="relative flex flex-1 flex-col px-6 pt-10 pb-6">
                  <span className="absolute -top-7 left-6 grid size-14 place-items-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-800 text-white shadow-lg shadow-primary-900/30 ring-4 ring-white transition duration-300 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon path={icons[p.icon]} />
                  </span>
                  <h3 className="text-xl font-bold text-secondary transition group-hover:text-primary-600">{p.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{p.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-600">
                    {p.cta}
                    <span className="grid size-7 place-items-center rounded-full bg-primary-50 transition duration-300 group-hover:translate-x-1 group-hover:bg-primary-600 group-hover:text-white">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />
      <MottoBand />
      <CategoryGrid />
      <HowItWorks />
      <Partners />

      <Faq />

    </>
  );
}
