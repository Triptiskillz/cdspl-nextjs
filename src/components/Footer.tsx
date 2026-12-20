import Link from "next/link";
import { fullAddress, siteConfig } from "@/lib/site";
import { categoryPath, coursePath, getCategories, getCourses, wilp } from "@/lib/content";
import { legalNav } from "@/lib/nav";
import { morePages } from "@/lib/pages";
import { blog } from "@/lib/blog";
import { Backdrop } from "./Backdrop";
import { Logo } from "./Logo";

const icon = {
  phone:
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  mail: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM22 6l-10 7L2 6",
  pin: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0ZM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  up: "M12 19V5M5 12l7-7 7 7",
};

// Social icons are picked by the domain of each URL in siteConfig.social.links.
const socialIcons: { match: string; label: string; path: string }[] = [
  { match: "linkedin.com", label: "LinkedIn", path: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z" },
  { match: "instagram.com", label: "Instagram", path: "M17 2H7a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5ZM16 11.4A4 4 0 1 1 12.6 8a4 4 0 0 1 3.4 3.4ZM17.5 6.5h.01" },
  { match: "facebook.com", label: "Facebook", path: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3V2Z" },
  { match: "youtube.com", label: "YouTube", path: "M22.5 6.4a2.8 2.8 0 0 0-2-2C18.9 4 12 4 12 4s-6.9 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1 12a29 29 0 0 0 .5 5.6 2.8 2.8 0 0 0 2 2c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a2.8 2.8 0 0 0 2-2A29 29 0 0 0 23 12a29 29 0 0 0-.5-5.6ZM9.8 15.5V8.5l5.7 3.5-5.7 3.5Z" },
  { match: "x.com", label: "X", path: "M4 4l16 16M20 4 4 20" },
  { match: "twitter.com", label: "X", path: "M4 4l16 16M20 4 4 20" },
];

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
  const offices = [
    [`${siteConfig.address.street},`, `${siteConfig.address.city}, ${siteConfig.address.region} ${siteConfig.address.postalCode}`],
    [siteConfig.registeredOffice],
  ];
  const tel = `tel:${siteConfig.phoneHref}`;
  const contacts = [
    { href: tel, icon: icon.phone, title: "Call us", value: siteConfig.phone },
    { href: `mailto:${siteConfig.email}`, icon: icon.mail, title: "Email us", value: siteConfig.email },
    {
      href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress())}`,
      icon: icon.pin,
      title: "Visit us",
      value: `${siteConfig.address.city}, ${siteConfig.address.region}`,
      external: true,
    },
  ];
  const socials = siteConfig.social.links.flatMap((url) => {
    const s = socialIcons.find((i) => url.includes(i.match));
    return s ? [{ ...s, url }] : [];
  });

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
        className="pointer-events-none absolute -bottom-[0.18em] left-1/2 -z-10 -translate-x-1/2 bg-gradient-to-b from-primary-600/[0.14] to-transparent bg-clip-text font-logo text-[13vw] leading-none font-extrabold tracking-tighter whitespace-nowrap text-transparent select-none"
      >
        Myskillsversity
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
            {socials.length > 0 && (
              <ul className="mt-6 flex gap-3">
                {socials.map((s) => (
                  <li key={s.url}>
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid size-10 place-items-center rounded-full border border-primary-200 bg-white/70 text-primary-600 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-primary-600 hover:bg-primary-600 hover:text-white"
                    >
                      <Svg d={s.path} className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <LinkColumn title={wilp.label} href={wilp.path} links={wilpLinks} />
          <LinkColumn title="Company" links={companyLinks} />

          <div>
            <p className="text-sm font-bold tracking-wide text-primary-700 uppercase">Our offices</p>
            <span aria-hidden="true" className="mt-3 block h-0.5 w-8 rounded-full bg-gradient-to-r from-primary-600 to-orange-400" />
            <div className="mt-5 space-y-5">
              {offices.map((lines) => (
                <address key={lines[0]} className="flex gap-3 text-sm leading-6 text-slate-600 not-italic">
                  <Svg d={icon.pin} className="mt-0.5 size-4 shrink-0 text-primary-500" />
                  <span>
                    {lines.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </span>
                </address>
              ))}
            </div>
            <Link href="/contact" className="btn-primary group mt-6 gap-2 rounded-full text-sm">
              Contact us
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
            © {siteConfig.name} · {siteConfig.legalName}. All rights reserved.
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
