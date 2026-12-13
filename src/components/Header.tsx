import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { mainNav, type NavItem } from "@/lib/nav";
import { images } from "@/lib/images";
import { wilp } from "@/lib/content";
import { Logo } from "./Logo";
import { MobileNav } from "./MobileNav";
import { NavMenuItem } from "./NavMenuItem";
import { NavTopLink } from "./NavTopLink";

// Top link with a gradient underline that grows on hover / when active.
const topLink = [
  "relative flex items-center gap-1 px-3 py-2 text-sm font-medium text-slate-700 transition-colors",
  "hover:text-primary-600 group-has-[:focus-visible]:text-primary-600 aria-[current=page]:text-primary-600",
  "after:absolute after:inset-x-3 after:-bottom-0.5 after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full",
  "after:bg-gradient-to-r after:from-primary-600 after:to-orange-400 after:transition-transform after:duration-300",
  "hover:after:scale-x-100 group-hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
  "[&>svg]:transition-transform [&>svg]:duration-300 group-hover:[&>svg]:rotate-180 group-data-closed:[&>svg]:rotate-0!",
].join(" ");

const panel = [
  "invisible absolute top-full z-50 pt-2 opacity-0 translate-y-2 transition-all duration-200 delay-150",
  "group-hover:delay-0 group-has-[:focus-visible]:delay-0 group-data-closed:delay-0!",
  "group-hover:visible group-hover:translate-y-0 group-hover:opacity-100",
  "group-has-[:focus-visible]:visible group-has-[:focus-visible]:translate-y-0 group-has-[:focus-visible]:opacity-100",
  // Force-closed right after a click (see NavMenuItem)
  "group-data-closed:invisible! group-data-closed:opacity-0!",
].join(" ");

function Chevron() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function MegaMenu({ item }: { item: NavItem }) {
  return (
    <div className={`${panel} inset-x-0`}>
      <div className="grid grid-cols-[1fr_17rem] overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/10">
        <div className="grid grid-cols-3 gap-x-6 gap-y-6 p-6">
          {item.children!.map((group) => (
            <div key={group.href}>
              <Link href={group.href} className="group/cat flex items-center gap-3 rounded-xl p-1.5 -m-1.5 transition hover:bg-primary-50">
                {group.image && (
                  <span className="relative size-11 shrink-0 overflow-hidden rounded-lg">
                    <Image
                      src={group.image.src}
                      alt=""
                      fill
                      sizes="44px"
                      className="object-cover transition duration-500 group-hover/cat:scale-110"
                    />
                  </span>
                )}
                <span>
                  <span className="block font-semibold text-secondary group-hover/cat:text-primary-600">{group.label}</span>
                  <span className="block text-xs text-slate-500">
                    {group.count} {group.count === 1 ? "programme" : "programmes"}
                  </span>
                </span>
              </Link>
              {group.children && (
                <ul className="mt-3 space-y-1 border-l border-slate-100 pl-3 text-sm">
                  {group.children.map((c) => (
                    <li key={c.href}>
                      <Link
                        href={c.href}
                        className="group/link flex items-center justify-between gap-2 rounded-md px-2 py-1 text-slate-600 transition hover:bg-slate-50 hover:text-primary-600"
                      >
                        <span className="line-clamp-1">{c.label}</span>
                        <span className="-translate-x-1 opacity-0 transition group-hover/link:translate-x-0 group-hover/link:opacity-100" aria-hidden="true">
                          →
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        <aside className="relative isolate flex flex-col justify-end overflow-hidden p-6 text-white">
          <Image src={images.classroom.src} alt="" fill sizes="17rem" className="-z-20 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950 via-primary-900/80 to-primary-800/30" />
          <p className="text-xs font-semibold tracking-wide text-primary-200 uppercase">Not sure where to start?</p>
          <p className="mt-2 text-xl leading-snug font-bold">Get free guidance from our counsellors</p>
          <Link href="/contact" className="btn-shine mt-5 inline-flex justify-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-primary-700 transition hover:-translate-y-0.5">
            Get free counselling
          </Link>
          <Link href={wilp.path} className="mt-3 text-center text-sm font-medium text-primary-100 hover:text-white">
            View all programmes →
          </Link>
        </aside>
      </div>
    </div>
  );
}

function Dropdown({ item }: { item: NavItem }) {
  return (
    <div className={`${panel} left-1/2 w-80 -translate-x-1/2`}>
      <ul className="rounded-2xl border border-slate-200 bg-white p-2 shadow-2xl shadow-slate-900/10">
        {item.children!.map((c) => (
          <li key={c.href}>
            <Link href={c.href} className="group/item flex items-center gap-3 rounded-xl p-2.5 transition hover:bg-primary-50">
              {c.icon && (
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-slate-100 text-slate-600 transition group-hover/item:bg-primary-600 group-hover/item:text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="size-5" aria-hidden="true">
                    <path d={c.icon} />
                  </svg>
                </span>
              )}
              <span>
                <span className="block text-sm font-semibold text-secondary group-hover/item:text-primary-700">{c.label}</span>
                {c.description && <span className="block text-xs text-slate-500">{c.description}</span>}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Header() {
  return (
    <header
      style={{ viewTransitionName: "site-header" }}
      className="header-raise sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-lg"
    >
      <div aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-primary-600 via-primary-400 to-orange-400" />
      <div className="container-page relative flex h-16 items-center justify-between lg:h-[4.5rem]">
        <Link href="/" aria-label={`${siteConfig.name} home`} className="transition hover:opacity-80">
          <Logo className="text-2xl lg:text-[1.7rem]" />
        </Link>

        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-1">
            {mainNav.map((item) => (
              <NavMenuItem key={item.label} className={`group flex h-full items-center ${item.mega ? "" : "relative"}`}>
                <NavTopLink
                  href={item.href}
                  className={topLink}
                  hasMenu={!!item.children}
                  match={item.mega ? [] : item.children?.map((c) => c.href)}
                >
                  {item.label}
                  {item.children && <Chevron />}
                </NavTopLink>
                {item.children && (item.mega ? <MegaMenu item={item} /> : <Dropdown item={item} />)}
              </NavMenuItem>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${siteConfig.phoneHref}`}
            aria-label={`Call ${siteConfig.phone}`}
            className="grid size-10 place-items-center rounded-full border border-slate-200 text-slate-600 transition hover:border-primary-200 hover:bg-primary-50 hover:text-primary-600"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4" aria-hidden="true">
              <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
            </svg>
          </a>
          <Link href="/contact" className="btn-primary group gap-1.5 rounded-full px-5 text-sm">
            Enquire now
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
          </Link>
        </div>

        <MobileNav items={mainNav} />
      </div>
    </header>
  );
}
