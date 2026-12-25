// The two sections shared by Home, About, Campus Connect and Talent Hiring: industries served and client logos.

import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { CountUp } from "./CountUp";
import {
  bfsiClients,
  clients,
  clientStats,
  industries,
  industryArt,
  industryRoles,
  type Client,
} from "@/lib/site";

// Corporate then BFSI, without repeating a logo that is in both lists.
const allClients = [...clients, ...bfsiClients.filter((b) => !clients.some((c) => c.logo === b.logo))];

const idx = (i: number) => ({ "--i": i }) as CSSProperties;

function ClientRow({ items, label }: { items: readonly Client[]; label: string }) {
  return (
    <div className="marquee overflow-hidden py-3">
      <div className="marquee-track" style={{ animationDuration: `${items.length * 3}s` }}>
        {[0, 1].map((copy) => (
          <ul
            key={copy}
            aria-label={copy === 0 ? label : undefined}
            aria-hidden={copy === 1 ? true : undefined}
            className="flex shrink-0 gap-4 pr-4"
          >
            {items.map((c) => (
              <li
                key={c.logo}
                title={c.name}
                className="grid size-32 shrink-0 place-items-center rounded-3xl border border-primary-100 bg-white p-3 transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:shadow-xl hover:shadow-primary-900/10 sm:size-36"
              >
                <Image
                  src={c.logo}
                  alt={copy === 0 ? c.name : ""}
                  width={150}
                  height={100}
                  className="h-auto w-full object-contain"
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/** "Industries We Serve": a card per sector on cbsplindia.com, with an isometric illustration and typical roles. */
export function IndustriesServed({
  cta = { href: "/talent-hiring-solutions#hire", label: "Post a Requirement" },
}: {
  cta?: { href: string; label: string };
}) {
  return (
    <section id="industries" className="section scroll-mt-16 bg-white">
      <div className="container-page">
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
          <div>
            <p className="eyebrow">Our expertise</p>
            <h2 className="heading mt-2">
              Industries <span className="text-gradient">We Serve</span>
            </h2>
          </div>
          <Link href={cta.href} className="group inline-flex items-center gap-2 font-semibold text-secondary hover:text-primary-700">
            {cta.label}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </Link>
        </div>

        <ul className="stagger mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
          {industries.map((name, i) => (
            <li
              key={name}
              style={idx(i % 7)}
              className="group rounded-3xl border border-primary-100 bg-white p-4 transition duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-900/10"
            >
              <Image
                src={industryArt(name)}
                alt=""
                width={220}
                height={252}
                className="-ml-1 h-auto w-28 transition duration-300 group-hover:scale-105"
              />
              <h3 className="mt-3 leading-snug font-semibold text-secondary">{name}</h3>
              <p className="mt-1.5 text-sm leading-5 text-slate-500">{industryRoles[name]}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Trusted by Leading Brands": heading and client totals on the left, one moving line of logos on the right. */
export function OurClients() {
  return (
    <section
      id="clients"
      className="section scroll-mt-20 overflow-hidden bg-gradient-to-b from-white via-primary-50/60 to-white"
    >
      <div className="container-page grid gap-10 lg:grid-cols-[19rem_minmax(0,1fr)] lg:items-center lg:gap-14">
        <div className="relative isolate">
          <div aria-hidden="true" className="absolute -inset-8 -z-10 rounded-full bg-primary-200/40 blur-3xl" />
          <h2 className="heading">
            Trusted by <span className="text-gradient">Leading Brands</span>
          </h2>
          <dl className="mt-6 flex gap-8">
            {clientStats.map((x) => (
              <div key={x.label} className="flex flex-col-reverse">
                <dt className="text-sm text-slate-600">{x.label}</dt>
                <dd className="text-4xl leading-tight font-extrabold text-primary-700">
                  <CountUp value={x.value} />
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="min-w-0">
          <h3 className="text-xl font-semibold text-secondary sm:text-2xl">Our Clients</h3>
          <div className="mt-4">
            <ClientRow items={allClients} label="Our clients" />
          </div>
        </div>
      </div>
    </section>
  );
}
