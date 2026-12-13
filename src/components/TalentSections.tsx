import type { CSSProperties } from "react";
import { CountUp } from "./CountUp";
import { Icon, icons } from "./Icon";
import { bfsiClients, clients, industries, siteStats } from "@/lib/site";

// Line icons (24×24) for each industry on cbsplindia.com's "Industries Served" list.
const industryIcons: Record<(typeof industries)[number], string> = {
  "Pharma & Healthcare": icons.heart,
  Electronics: "M6 6h12v12H6zM9 9h6v6H9zM4 9h2M4 15h2M18 9h2M18 15h2M9 4v2M15 4v2M9 18v2M15 18v2",
  Electricals: "M13 2 3 14h9l-1 8 10-12h-9l1-8Z",
  "IT & Telecom": icons.monitor,
  Infrastructure: icons.building,
  FMCG: "M3 3h2l2.4 12.4a2 2 0 0 0 2 1.6h9.2a2 2 0 0 0 2-1.6L22 7H6M10 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2ZM19 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z",
  Retail: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4ZM3 6h18M16 10a4 4 0 0 1-8 0",
  FMCD: icons.layers,
  "Office Automation": "M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z",
  "E-commerce": "M21 8 12 3 3 8v8l9 5 9-5V8ZM3 8l9 5 9-5M12 13v8",
  Logistics: "M1 3h15v13H1zM16 8h4l3 3v5h-7M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  BFSI: "M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3",
  "Media & Entertainment": "M2 4h20v16H2zM7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5",
  Automotive: "M5 17h14M6 17v2M18 17v2M3 13l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6v4H3v-4ZM7 14h.01M17 14h.01",
};

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

/** Extra sections for /talent-hiring-solutions: industries served, clients and success stories. */
export function TalentSections() {
  const colleges = siteStats.find((s) => s.icon === "building")?.value ?? "500+";
  // "Success stories" on cbsplindia.com are shown as headline numbers — these are the verified ones.
  const results = [
    { value: `${clients.length}+`, label: "Corporate clients", icon: icons.briefcase },
    { value: `${bfsiClients.length}+`, label: "BFSI clients", icon: icons.award },
    { value: colleges, label: "College tie-ups", icon: icons.cap },
    { value: "28,500+", label: "Gig workers registered", icon: icons.users },
    { value: "6,500+", label: "Pincodes covered", icon: icons.target },
    { value: "2,000+", label: "Cities covered", icon: icons.trend },
  ];

  return (
    <>
      {/* Industries served */}
      <section className="section">
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow">Industries served</p>
              <h2 className="heading mt-2">
                Talent for <span className="text-gradient">{industries.length} industries</span>
              </h2>
            </div>
            <p className="reveal text-slate-600 lg:text-right">
              From pharma and electronics to e-commerce and BFSI — we know the roles, skills and hiring cycles of each sector.
            </p>
          </div>
          <ul className="stagger mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-7">
            {industries.map((name, i) => (
              <li
                key={name}
                style={idx(i % 7)}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-slate-200 bg-white px-3 py-6 text-center shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/10"
              >
                <span className="grid size-14 place-items-center rounded-2xl bg-primary-50 text-primary-600 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-primary-600 group-hover:text-white">
                  <Icon path={industryIcons[name]} />
                </span>
                <span className="text-sm font-semibold text-secondary">{name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our clients */}
      <section className="section bg-gradient-to-b from-primary-50/70 to-white">
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow">Our clients</p>
            <h2 className="heading mt-2">
              Trusted by <span className="text-gradient">leading brands</span>
            </h2>
            <p className="reveal mt-4 text-slate-600">
              Companies across e-commerce, tech, manufacturing and financial services hire with {clients.length + bfsiClients.length - 2}+
              {" "}partners like us.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {[
              { title: "Corporate clients", names: clients, icon: icons.briefcase },
              { title: "BFSI clients", names: bfsiClients, icon: icons.award },
            ].map((group) => (
              <div key={group.title} className="reveal rounded-3xl border border-slate-200 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 text-white shadow-lg shadow-primary-900/20">
                      <Icon path={group.icon} className="size-5" />
                    </span>
                    <h3 className="text-lg font-bold text-secondary">{group.title}</h3>
                  </div>
                  <span className="rounded-full bg-primary-50 px-3 py-1 text-sm font-bold text-primary-700">{group.names.length}</span>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {group.names.map((n) => (
                    <li
                      key={n}
                      className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-bold tracking-tight text-slate-700 transition hover:-translate-y-0.5 hover:border-primary-300 hover:bg-white hover:text-primary-700 hover:shadow-md"
                    >
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Success stories */}
      <section className="section relative isolate overflow-hidden bg-secondary text-white">
        <div aria-hidden="true" className="grid-pattern -z-10 opacity-20" />
        <div aria-hidden="true" className="absolute -top-32 left-1/4 -z-10 size-96 rounded-full bg-primary-700/40 blur-3xl" />
        <div aria-hidden="true" className="absolute -right-24 -bottom-32 -z-10 size-96 rounded-full bg-orange-500/15 blur-3xl" />
        <div className="container-page">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">Success stories</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
              Our results <span className="text-gradient">in numbers</span>
            </h2>
            <p className="reveal mt-4 text-slate-300">
              Every number is a hiring requirement met — from single specialist roles to large gig workforces across India.
            </p>
          </div>
          <dl className="stagger mt-12 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {results.map((r, i) => (
              <div
                key={r.label}
                style={idx(i % 3)}
                className="group flex flex-col-reverse items-start gap-1 rounded-3xl border border-white/10 bg-white/[0.04] p-6 transition duration-300 hover:-translate-y-1 hover:border-primary-500/50 hover:bg-white/[0.08] sm:p-8"
              >
                <dt className="text-sm text-slate-300 sm:text-base">{r.label}</dt>
                <dd className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  <CountUp value={r.value} />
                </dd>
                <span className="mb-4 grid size-12 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 shadow-lg shadow-black/30 transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                  <Icon path={r.icon} />
                </span>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}
