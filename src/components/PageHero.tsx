import Image from "next/image";
import type { ReactNode } from "react";
import { delay } from "@/lib/motion";
import { Backdrop } from "./Backdrop";
import { Breadcrumbs } from "./Breadcrumbs";
import { Tilt } from "./Tilt";

type Crumb = { href: string; label: string };

/** Inner-page hero in the same style as the home page hero. */
export function PageHero({
  crumbs,
  eyebrow,
  title,
  intro,
  image,
  aside,
  background,
  dark = false,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  image?: { src: string; alt: string };
  /** Right-hand column (e.g. an enquiry form); shown on every screen size, replaces `image`. */
  aside?: ReactNode;
  /** Full-bleed photo behind the hero, faded to white on the text side. */
  background?: { src: string; alt: string };
  /** White text, for heroes placed on a dark background. */
  dark?: boolean;
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      {background ? (
        <>
          <Image src={background.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-b from-white/95 via-white/90 to-white lg:bg-gradient-to-r lg:from-white lg:via-white/90 lg:to-primary-950/40"
          />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-32 bg-gradient-to-t from-white to-transparent" />
          <div aria-hidden="true" className="grid-pattern -z-10 opacity-40" />
        </>
      ) : (
        <Backdrop />
      )}
      <div
        className={`container-page grid gap-12 py-12 sm:py-16 ${
          aside ? "lg:grid-cols-[1.05fr_0.95fr] lg:gap-14" : image ? "items-center lg:grid-cols-[1.15fr_0.85fr]" : "items-center"
        }`}
      >
        <div className="max-w-3xl">
          <div className="animate-in">
            <Breadcrumbs items={crumbs} dark={dark} />
          </div>
          {eyebrow && (
            <p
              className={`animate-in mt-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm font-semibold backdrop-blur ${
                dark ? "border-white/20 bg-white/10 text-white" : "border-primary-200 bg-white/70 text-primary-700"
              }`}
              style={delay(60)}
            >
              <span className={`size-1.5 rounded-full ${dark ? "bg-primary-400" : "bg-primary-600"}`} aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1
            className={`animate-in mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl ${dark ? "text-white" : "text-secondary"} ${aside ? "lg:text-[2.75rem] lg:leading-[1.12]" : ""}`}
            style={delay(120)}
          >
            {title}
          </h1>
          {intro && (
            <p className={`animate-in mt-5 text-lg leading-8 ${dark ? "text-slate-200" : "text-slate-600"}`} style={delay(180)}>
              {intro}
            </p>
          )}
          {children && (
            <div className="animate-in mt-8 flex flex-wrap items-center gap-3 max-sm:[&>.btn-primary]:w-full max-sm:[&>.btn-secondary]:w-full" style={delay(240)}>
              {children}
            </div>
          )}
        </div>
        {aside && (
          <div className="animate-in relative lg:sticky lg:top-24 lg:self-start" style={delay(200)}>
            {aside}
          </div>
        )}
        {image && !aside && (
          <div className="animate-in relative hidden lg:block" style={delay(200)}>
            <Tilt>
              <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-2xl shadow-primary-900/25 ring-1 ring-white/50">
                <Image src={image.src} alt={image.alt} fill priority sizes="34rem" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary-900/30 to-transparent" />
              </div>
            </Tilt>
            <div aria-hidden="true" className="absolute -bottom-5 -left-5 -z-10 size-32 rounded-3xl bg-primary-200/60" />
            <div aria-hidden="true" className="absolute -top-4 -right-4 -z-10 size-20 rounded-full border-8 border-primary-100" />
          </div>
        )}
      </div>
    </section>
  );
}

/** Small pill used for metadata in heroes (duration, mode, date…). */
export function HeroChip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3.5 py-1.5 text-sm font-medium text-slate-700 shadow-sm backdrop-blur">
      {children}
    </span>
  );
}
