import Link from "next/link";
import { fullAddress, mapQuery, siteConfig } from "@/lib/site";
import { categoryPath, coursePath, getCategories, getCourses, wilp } from "@/lib/content";
import { legalNav } from "@/lib/nav";
import { morePages } from "@/lib/pages";
import { blog } from "@/lib/blog";
import { Backdrop } from "./Backdrop";
import { Logo } from "./Logo";
import { SocialLinks } from "./SocialLinks";

const icon = {
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM22 6l-10 7L2 6",
  pin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  up: "M12 19V5M5 12l7-7 7 7",
};

function Svg({ d, className = "size-5" }: { d: string; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const linkClass =
  "group/link inline-flex items-center gap-0 text-slate-600 transition-all duration-300 hover:gap-2 hover:text-primary-600 before:h-px before:w-0 before:bg-primary-500 before:transition-all before:duration-300 hover:before:w-3";

function LinkColumn({ title, href, links }: { title: string; href?: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="text-sm font-bold tracking-wide text-primary-700 uppercase">
        {href ? (
          <Link href={href} className="transition hover:text-primary-500">
            {title}
          </Link>
        ) : (
          title
        )}
      </p>
      <span aria-hidden="true" className="mt-3 block h-0.5 w-8 rounded-full bg-gradient-to-r from-primary-600 to-orange-400" />
      <ul className="mt-5 space-y-3 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={linkClass}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const wilpLinks = getCategories().map((c) => {
    const courses = getCourses(c.slug);
    return { label: c.title, href: courses.length === 1 ? coursePath(courses[0]) : categoryPath(c) };
  });
  const companyLinks = [
    { href: "/about", label: "About us" },
    ...Object.values(morePages).map((p) => ({ href: p.path, label: p.label })),
    { href: blog.path, label: blog.label },
  ];
  const tel = `tel:${siteConfig.phoneHref}`;
  const contacts = [
    { href: tel, icon: icon.phone, title: "Call us", value: siteConfig.phone },
    { href: `mailto:${siteConfig.email}`, icon: icon.mail, title: "Email us", value: siteConfig.email },
    {
      href: `https://www.google.com/maps/search/?api=1&query=${mapQuery()}`,
      icon: icon.pin,
      title: "Visit us",
      value: `${siteConfig.address.city}, ${siteConfig.address.region}`,
      external: true,
    },
  ];
  return (
    <footer className="relative isolate mt-auto">
      {/* Hero-style light area: pink→white gradient, grid and floating blobs */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-primary-100 via-primary-50 to-primary-100 text-slate-700">
      <Backdrop />
      {/* Extra red glows on top of the hero backdrop */}
      <div aria-hidden="true" className="blob -top-24 right-1/4 -z-10 size-[30rem] bg-primary-500/20" style={{ animationDelay: "-4s" }} />
      <div aria-hidden="true" className="blob bottom-0 -left-20 -z-10 size-96 bg-primary-400/25" style={{ animationDelay: "-9s" }} />
      <div aria-hidden="true" className="blob -right-24 bottom-10 -z-10 size-80 bg-primary-600/15" style={{ animationDelay: "-14s" }} />
      <p
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[0.07em] left-1/2 -z-10 -translate-x-1/2 bg-gradient-to-b from-primary-600/[0.16] to-primary-600/[0.07] bg-clip-text font-logo pb-[0.08em] text-[12.5vw] leading-none font-extrabold tracking-tighter whitespace-nowrap text-transparent select-none"
      >
        MySkillsVersity
      </p>

      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-primary-700 via-primary-500 to-orange-400" />
      <div className="container-page">
        {/* Contact cards */}
        <div className="grid gap-4 border-b border-primary-200 py-10 sm:grid-cols-3">
          {contacts.map((c) => (
            <a
              key={c.title}
              href={c.href}
              {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group flex items-center gap-4 rounded-2xl border border-white/70 bg-white/85 p-5 shadow-lg shadow-primary-900/10 backdrop-blur-md transition duration-300 hover:-translate-y-1 hover:border-primary-200 hover:bg-white hover:shadow-xl hover:shadow-primary-900/15"
            >
              <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 text-white shadow-lg shadow-primary-900/20 transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                <Svg d={c.icon} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs text-slate-500">{c.title}</span>
                <span className="block truncate font-semibold text-secondary group-hover:text-primary-600">{c.value}</span>
              </span>
            </a>
          ))}
        </div>

        {/* Main columns */}
        <div className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label={`${siteConfig.name} home`} className="inline-block transition hover:opacity-80">
              <Logo className="text-3xl" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-600">{siteConfig.description}</p>
            <SocialLinks show={["linkedin", "instagram"]} className="mt-6" />
          </div>

          <LinkColumn title={wilp.label} href={wilp.path} links={wilpLinks} />
          <LinkColumn title="Company" links={companyLinks} />

          <div>
            <p className="text-sm font-bold tracking-wide text-primary-700 uppercase">Our Offices</p>
            <span aria-hidden="true" className="mt-3 block h-0.5 w-8 rounded-full bg-gradient-to-r from-primary-600 to-orange-400" />
            <address className="mt-5 space-y-4 text-sm leading-6 text-slate-600 not-italic">
              <a href={`mailto:${siteConfig.email}`} className="flex gap-3 transition hover:text-primary-600">
                <Svg d={icon.mail} className="mt-1 size-4 shrink-0 text-primary-500" />
                <span className="min-w-0 [overflow-wrap:anywhere]">{siteConfig.email}</span>
              </a>
              <a href={tel} className="flex gap-3 transition hover:text-primary-600">
                <Svg d={icon.phone} className="mt-1 size-4 shrink-0 text-primary-500" />
                {siteConfig.phone}
              </a>
              <p className="flex gap-3">
                <Svg d={icon.pin} className="mt-1 size-4 shrink-0 text-primary-500" />
                {fullAddress()}
              </p>
            </address>
            <Link href="/contact" className="btn-primary group mt-6 gap-2 rounded-full text-sm">
              Contact Us
              <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>

      </div>

      {/* Bottom bar */}
      <div className="bg-gradient-to-r from-primary-700 via-primary-600 to-primary-700">
        <div className="container-page flex flex-col items-center gap-4 py-6 text-xs text-white/90 sm:flex-row sm:justify-between">
          <p className="text-center sm:text-left">
            © 2027 {siteConfig.name}. All Rights Reserved.
          </p>
          <nav aria-label="Legal">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
              {legalNav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition hover:text-white hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href="#"
            aria-label="Back to top"
            className="group grid size-10 place-items-center rounded-full border border-white/40 text-white transition duration-300 hover:-translate-y-1 hover:border-white hover:bg-white hover:text-primary-600"
          >
            <Svg d={icon.up} className="size-4 transition-transform group-hover:-translate-y-0.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
