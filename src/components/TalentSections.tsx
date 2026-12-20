import type { CSSProperties } from "react";
import Image from "next/image";
import { CountUp } from "./CountUp";
import { Icon, icons } from "./Icon";
import { categoryImages } from "@/lib/images";
import { bfsiClients, clients, industries, siteStats, type Client } from "@/lib/site";

// Line icons (24×24) for each industry on cbsplindia.com's "Industries Served" list.
export const industryIcons: Record<(typeof industries)[number], string> = {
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
  Logistics:
    "M1 3h15v13H1zM16 8h4l3 3v5h-7M5.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM18.5 21a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z",
  BFSI: "M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v3M12 14v3M16 14v3",
  "Media & Entertainment": "M2 4h20v16H2zM7 4v16M17 4v16M2 9h5M2 15h5M17 9h5M17 15h5",
  Automotive: "M5 17h14M6 17v2M18 17v2M3 13l2-6a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 6v4H3v-4ZM7 14h.01M17 14h.01",
};

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

const num = (i: number) => String(i + 1).padStart(2, "0");

function ClientRow({ items, reverse, label }: { items: readonly Client[]; reverse?: boolean; label: string }) {
  return (
    <div className="marquee overflow-hidden py-3">
      <div className={`marquee-track ${reverse ? "marquee-reverse" : ""}`} style={{ animationDuration: `${items.length * 3}s` }}>
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? label : undefined}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 gap-4 pr-4"
          >
            {items.map((c) => (
              <li
                key={c.name}
                title={c.name}
                className="grid h-24 w-40 shrink-0 place-items-center rounded-2xl border border-slate-200 bg-white px-4 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/10 sm:h-28 sm:w-48"
              >
                <Image
                  src={c.logo}
                  alt={copy === 0 ? c.name : ""}
                  width={150}
                  height={100}
                  className="h-16 w-auto object-contain sm:h-20"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** "Industries We Serve" (the 14 sectors on cbsplindia.com) — used on Talent Hiring and Campus Connect. */
export function IndustriesServed({
  cta = { href: "#hire", label: "Post a requirement" },
}: {
  cta?: { href: string; label: string };
}) {
  return (
    <section className="section relative isolate overflow-hidden bg-secondary text-white">
      <div aria-hidden="true" className="grid-pattern -z-10 opacity-20" />
      <div aria-hidden="true" className="absolute -top-40 -left-32 -z-10 size-[28rem] rounded-full bg-primary-700/40 blur-3xl" />
      <div
        aria-hidden="true"
        className="absolute -right-32 -bottom-40 -z-10 size-[28rem] rounded-full bg-primary-900/50 blur-3xl"
      />
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">Our expertise</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Industries <span className="text-gradient">We Serve</span>
          </h2>
          <p className="reveal mt-4 leading-7 text-slate-300">
            From pharma and electronics to e-commerce and BFSI — we know the roles, skills and hiring cycles of each sector.
          </p>
          <div className="reveal-clip relative mt-8 aspect-[4/3] overflow-hidden rounded-3xl shadow-2xl shadow-black/40">
            <Image
              src={categoryImages["b-tech"].src}
              alt={categoryImages["b-tech"].alt}
              fill
              sizes="(min-width: 1024px) 26rem, 100vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-primary-950/95 via-primary-900/40 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex items-end gap-4 p-6">
              <span className="text-7xl leading-none font-black tracking-tighter">
                <CountUp value={String(industries.length)} />
              </span>
              <span className="pb-1 text-sm leading-5 text-primary-100">
                industries hiring
                <br />
                with us across India
              </span>
            </div>
          </div>
          <a href={cta.href} className="btn-primary group mt-6 gap-2">
            {cta.label}{" "}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </a>
        </div>

        <ul className="stagger grid gap-3 sm:grid-cols-2">
          {industries.map((name, i) => (
            <li
              key={name}
              style={idx(i % 6)}
              className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-primary-500/60 hover:bg-white/[0.08]"
            >
              <span
                aria-hidden="true"
                className="absolute inset-y-0 left-0 w-1 origin-top scale-y-0 bg-gradient-to-b from-primary-400 to-primary-700 transition duration-300 group-hover:scale-y-100"
              />
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-white/10 text-primary-300 transition duration-300 group-hover:scale-110 group-hover:-rotate-6 group-hover:bg-gradient-to-br group-hover:from-primary-500 group-hover:to-primary-800 group-hover:text-white">
                <Icon path={industryIcons[name]} />
              </span>
              <span className="font-semibold">{name}</span>
              <span className="ml-auto text-sm font-bold text-white/25 tabular-nums transition group-hover:text-primary-300">
                {num(i)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Lower sections of /talent-hiring-solutions: industries served, clients and success stories. */
export function TalentSections() {
  const colleges = siteStats.find((s) => s.icon === "building")?.value ?? "500+";
  const brandCount = new Set([...clients, ...bfsiClients].map((c) => c.name)).size;
  // cbsplindia.com shows its "Success Stories" as headline numbers — these are the verified ones.
  const results = [
    { value: "6,500+", label: "Pincodes covered" },
    { value: "2,000+", label: "Cities covered" },
    { value: colleges, label: "College tie-ups" },
    { value: `${brandCount}+`, label: "Clients" },
  ];

  return (
    <>
      <IndustriesServed />

      {/* Our Clients */}
      <section
        id="clients"
        className="section scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-primary-50/60 to-white"
      >
        <div className="container-page">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <p className="eyebrow">Our clients</p>
              <h2 className="heading mt-2">
                Trusted by <span className="text-gradient">leading brands</span>
              </h2>
              <p className="reveal mt-4 max-w-xl text-slate-600">
                Companies across e-commerce, technology, manufacturing and financial services rely on us to hire the right people,
                fast.
              </p>
            </div>
            <dl className="reveal grid grid-cols-2 gap-3 lg:justify-self-end">
              {[
                { v: clients.length, l: "Corporate clients" },
                { v: bfsiClients.length, l: "BFSI clients" },
              ].map((x) => (
                <div key={x.l} className="flex flex-col-reverse rounded-2xl border border-slate-200 bg-white px-6 py-4 shadow-sm">
                  <dt className="text-sm text-slate-500">{x.l}</dt>
                  <dd className="text-3xl font-extrabold text-primary-700">
                    <CountUp value={`${x.v}+`} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        <div className="mt-12 space-y-3">
          <div className="container-page flex items-center gap-3">
            <span className="rounded-full bg-secondary px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
              Corporate
            </span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <ClientRow items={clients} label="Corporate clients" />
          <div className="container-page flex items-center gap-3 pt-4">
            <span className="rounded-full bg-primary-600 px-3 py-1 text-xs font-bold tracking-wide text-white uppercase">
              BFSI
            </span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <ClientRow items={bfsiClients} label="BFSI clients" reverse />
        </div>
      </section>

      {/* Success Stories — compact stat band */}
      <section className="pb-10 sm:pb-12">
        <div className="container-page">
          <div className="bg-animated relative isolate overflow-hidden rounded-3xl px-6 py-8 text-white shadow-xl shadow-primary-900/25 sm:px-10">
            <div aria-hidden="true" className="grid-pattern -z-10 opacity-25" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <div className="shrink-0 lg:w-56">
                <p className="text-xs font-semibold tracking-wide text-primary-100 uppercase">Success stories</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">Our results in numbers</h2>
              </div>
              <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5 lg:border-l lg:border-white/20 lg:pl-10">
                {[{ value: "28,500+", label: "Gig workers" }, ...results].map((r) => (
                  <div key={r.label} className="flex flex-col-reverse">
                    <dt className="text-xs text-primary-100 sm:text-sm">{r.label}</dt>
                    <dd className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                      <CountUp value={r.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
