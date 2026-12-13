import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "@/components/CountUp";
import { CtaBand } from "@/components/CtaBand";
import { Icon, icons } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { images, pageImages } from "@/lib/images";
import { industries, siteConfig, siteStats, universityPartners } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${siteConfig.name} — our mission, values and the team helping learners build future-ready skills.`,
  alternates: { canonical: "/about" },
  openGraph: { url: "/about" },
};

const values = [
  { icon: icons.users, title: "Inclusive teams", text: "Inclusive teams bring a wider range of viewpoints — and better decisions." },
  { icon: icons.heart, title: "Diversity & inclusion", text: "We are committed to diversity and inclusion in everything we do." },
  { icon: icons.award, title: "Ethical standards", text: "We work to the highest legal and ethical standards with every partner." },
];

const pillars = [
  { icon: icons.cap, title: "Higher Education" },
  { icon: icons.monitor, title: "Skill Development" },
  { icon: icons.trend, title: "Career Growth" },
  { icon: icons.briefcase, title: "Industry Partnerships" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ href: "/about", label: "About" }]}
        eyebrow="About us"
        title={
          <>
            About <span className="text-gradient">{siteConfig.name}</span>
          </>
        }
        intro={`${siteConfig.name} is the skilling brand of ${siteConfig.company} — dedicated to the employment and skilling landscape. We partner with businesses and educational institutions to offer recruitment, skilling and staffing solutions that bridge the gap between talent and opportunity.`}
        image={pageImages.about}
      >
        <Link href="/wilp-program" className="btn-primary group gap-2">
          Explore programmes <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
        </Link>
        <Link href="/contact" className="btn-secondary">
          Contact us
        </Link>
      </PageHero>

      {/* What we stand for — from the brand banner */}
      <section className="border-y border-slate-200 bg-white">
        <ul className="container-page grid grid-cols-2 divide-slate-200 lg:grid-cols-4 lg:divide-x">
          {pillars.map((p) => (
            <li key={p.title} className="reveal group flex items-center justify-center gap-3 px-4 py-6 text-center">
              <span className="text-secondary transition group-hover:scale-110 group-hover:text-primary-600">
                <Icon path={p.icon} className="size-7" />
              </span>
              <span className="font-semibold text-secondary">{p.title}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Mission & vision */}
      <section className="section overflow-hidden">
        <div className="container-page grid items-center gap-14 lg:grid-cols-2">
          <div className="reveal relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-primary-900/20">
              <Image src={images.classroom.src} alt={images.classroom.alt} fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
            </div>
            <div className="absolute -right-4 -bottom-8 grid grid-cols-2 gap-3 rounded-2xl bg-white p-4 shadow-xl sm:right-6">
              {siteStats.slice(0, 2).map((st) => (
                <div key={st.label} className="px-3 text-center">
                  <p className="text-2xl font-extrabold text-primary-600">
                    <CountUp value={st.value} />
                  </p>
                  <p className="text-xs text-slate-500">{st.label}</p>
                </div>
              ))}
            </div>
            <div aria-hidden="true" className="absolute -top-6 -left-6 -z-10 size-40 rounded-3xl bg-primary-100" />
          </div>
          <div className="space-y-6">
            <div>
              <p className="eyebrow">Our purpose</p>
              <h2 className="heading mt-2">
                Connecting skills <span className="text-gradient">with opportunity</span>
              </h2>
            </div>
            {[
              { icon: icons.target, title: "Our mission", text: "To help job seekers build the right skills and get placed in top companies." },
              { icon: icons.eye, title: "Our story", text: "Founded by a leader with deep experience in training and placement, to give people access to quality services at reasonable prices." },
            ].map((m) => (
              <div key={m.title} className="card flex gap-5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 text-white shadow-lg shadow-primary-900/20">
                  <Icon path={m.icon} />
                </span>
                <div>
                  <h3 className="text-lg font-bold text-secondary">{m.title}</h3>
                  <p className="mt-1 leading-7 text-slate-600">{m.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* University partners & industries */}
      <section className="section bg-slate-50">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">University partners</p>
            <h2 className="heading mt-2">
              Recognised <span className="text-gradient">qualifications</span>
            </h2>
            <p className="reveal mt-4 text-slate-600">
              Our WILP programmes are offered with UGC-recognised and UGC/AICTE-approved university partners.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {universityPartners.map((u) => (
              <li key={u.name} className="card group flex flex-col items-center p-5 text-center">
                <span className="relative block h-24 w-full">
                  <Image src={u.logo} alt={`${u.name} logo`} fill sizes="(min-width: 1024px) 16rem, 45vw" className="object-contain transition duration-500 group-hover:scale-105" />
                </span>
                <span className="mt-4 text-sm font-semibold text-secondary">{u.name}</span>
              </li>
            ))}
          </ul>

          <div className="mt-20 text-center">
            <p className="eyebrow">Industries we serve</p>
            <ul className="mx-auto mt-6 flex max-w-4xl flex-wrap justify-center gap-3">
              {industries.map((ind) => (
                <li
                  key={ind}
                  className="reveal rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:-translate-y-0.5 hover:border-primary-300 hover:text-primary-700"
                >
                  {ind}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Our values</p>
            <h2 className="heading mt-2">
              What we <span className="text-gradient">believe in</span>
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {values.map((v) => (
              <div key={v.title} className="card group text-center">
                <span className="mx-auto grid size-14 place-items-center rounded-2xl bg-primary-50 text-primary-600 transition duration-300 group-hover:-rotate-6 group-hover:bg-primary-600 group-hover:text-white">
                  <Icon path={v.icon} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-secondary">{v.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBand className="py-16 sm:py-24" />
    </>
  );
}
