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
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: ReactNode;
  title: ReactNode;
  intro?: ReactNode;
  image?: { src: string; alt: string };
  children?: ReactNode;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-b from-primary-50 to-white">
      <Backdrop />
      <div className={`container-page grid items-center gap-12 py-12 sm:py-16 ${image ? "lg:grid-cols-[1.15fr_0.85fr]" : ""}`}>
        <div className="max-w-3xl">
          <div className="animate-in">
            <Breadcrumbs items={crumbs} />
          </div>
          {eyebrow && (
            <p
              className="animate-in mt-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/70 px-3 py-1 text-sm font-semibold text-primary-700 backdrop-blur"
              style={delay(60)}
            >
              <span className="size-1.5 rounded-full bg-primary-600" aria-hidden="true" />
              {eyebrow}
            </p>
          )}
          <h1 className="animate-in mt-4 text-4xl font-extrabold tracking-tight text-secondary sm:text-5xl" style={delay(120)}>
            {title}
          </h1>
          {intro && (
            <p className="animate-in mt-5 text-lg leading-8 text-slate-600" style={delay(180)}>
              {intro}
            </p>
          )}
          {children && (
            <div className="animate-in mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center" style={delay(240)}>
              {children}
            </div>
          )}
        </div>
        {image && (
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
