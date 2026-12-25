import type { ReactNode } from "react";
import Image from "next/image";
import { Icon, icons } from "./Icon";
import { idx } from "./SectionHeading";

// Shared building blocks for the "More" pages (Scholarship, Campus Connect, Channel Partner, CSR, Talent Hiring):
// photo banner → full-width sections, one after another (Panel) → benefits band → audience cards → red apply band.

type Photo = { src: string; alt: string };

/** Red sub-heading used inside sections. */
export function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-2xl font-bold tracking-tight text-primary-700 sm:text-3xl ${className}`}>{children}</h2>;
}

/** One full-width page section. `id` makes it linkable (`#id`); alternate `tint` to separate neighbours. */
export function Panel({ id, tint, children }: { id: string; tint?: boolean; children: ReactNode }) {
  return (
    <section id={id} className={`relative isolate scroll-mt-16 overflow-hidden ${tint ? "bg-slate-50" : "bg-white"}`}>
      <div className="container-page py-14 sm:py-20">{children}</div>
    </section>
  );
}

/** Banner: text on a light wash at the left, photo fading in from the right. */
export function PhotoBanner({
  eyebrow,
  title,
  motto,
  text,
  image,
  cta,
}: {
  eyebrow: string;
  title: ReactNode;
  motto?: ReactNode;
  text: ReactNode;
  image: Photo;
  cta: { href: string; label: string };
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-r from-primary-50 via-white to-white">
      <div className="absolute inset-y-0 right-0 -z-10 hidden w-[58%] md:block">
        <Image src={image.src} alt={image.alt} fill priority sizes="58vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/40 to-transparent" />
      </div>
      <div aria-hidden="true" className="grid-pattern -z-20 opacity-40" />
      <div className="container-page py-14 sm:py-20 lg:py-24">
        <div className="max-w-xl">
          <p className="animate-in text-sm font-bold tracking-[0.2em] text-primary-600 uppercase">{eyebrow}</p>
          <h1 className="animate-in mt-3 text-4xl font-extrabold tracking-tight text-secondary sm:text-5xl">{title}</h1>
          {motto && <p className="animate-in mt-4 text-xl font-semibold text-primary-700 italic sm:text-2xl">{motto}</p>}
          <p className="animate-in mt-5 text-lg leading-8 text-slate-700">{text}</p>
          <a href={cta.href} className="btn-primary group animate-in mt-8 gap-2 px-6 py-3.5">
            {cta.label}
            <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
      <div className="relative aspect-[16/9] md:hidden">
        <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" />
      </div>
    </section>
  );
}

/** Photo with an offset tinted block behind it. */
export function OffsetPhoto({ image }: { image: Photo }) {
  return (
    <div className="relative mx-auto w-full max-w-lg">
      <div aria-hidden="true" className="absolute inset-0 -z-10 translate-x-4 translate-y-4 rounded-[2rem] bg-primary-100" />
      <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 32rem, 100vw" className="object-cover" />
      </div>
      <div aria-hidden="true" className="absolute -top-5 -left-5 size-20 rounded-full border-8 border-primary-100" />
    </div>
  );
}

/** Text beside a photo; `highlight` is a red-ruled callout under the text. */
export function SplitText({
  heading,
  children,
  highlight,
  image,
  reverse,
}: {
  heading?: ReactNode;
  children: ReactNode;
  highlight?: ReactNode;
  image: Photo;
  reverse?: boolean;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className={reverse ? "lg:order-2" : ""}>
        {heading && <h3 className="text-xl font-bold text-secondary">{heading}</h3>}
        <div className="mt-4 space-y-4 leading-7 text-slate-700">{children}</div>
        {highlight && (
          <p className="mt-6 border-l-4 border-primary-600 bg-primary-50/60 py-3 pr-4 pl-5 font-semibold text-secondary">
            {highlight}
          </p>
        )}
      </div>
      <OffsetPhoto image={image} />
    </div>
  );
}

/** List of short points with red ticks. */
export function TickList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-2.5">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-slate-700">
          <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-primary-600 text-white">
            <Icon path={icons.check} className="size-3" />
          </span>
          {t}
        </li>
      ))}
    </ul>
  );
}

/** Small centred icon cards (e.g. Study + Work pillars, partner benefits). */
export function Pillars({
  items,
  iconPaths,
  cols = "lg:grid-cols-4",
}: {
  items: readonly { title: string; text?: string }[];
  iconPaths: string[];
  cols?: string;
}) {
  return (
    <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 ${cols}`}>
      {items.map((p, i) => (
        <li key={p.title} className="rounded-2xl border border-primary-200 bg-white p-5 text-center shadow-sm">
          <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary-50 text-primary-600">
            <Icon path={iconPaths[i % iconPaths.length]} className="size-6" />
          </span>
          <h3 className="mt-3 font-bold text-primary-700">{p.title}</h3>
          {p.text && <p className="mt-1 text-sm leading-6 text-slate-600">{p.text}</p>}
        </li>
      ))}
    </ul>
  );
}

/** Numbered step cards. */
export function Steps({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((st, i) => (
        <li key={st.title} className="relative rounded-2xl border border-primary-200 bg-white p-6 shadow-sm">
          <span className="absolute top-5 right-5 text-4xl font-extrabold text-primary-100">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="grid size-10 place-items-center rounded-full bg-primary-600 font-bold text-white">{i + 1}</span>
          <h3 className="mt-4 text-lg font-bold text-secondary">{st.title}</h3>
          <p className="mt-1 text-sm leading-6 text-slate-600">{st.text}</p>
        </li>
      ))}
    </ol>
  );
}

/** Photo cards with a big label over the image (e.g. MBA & MSW). */
export function PhotoCards({
  items,
  cols = "md:grid-cols-2",
}: {
  items: readonly { short: string; name?: string; text: string; image: Photo; href?: string }[];
  cols?: string;
}) {
  return (
    <div className={`grid gap-6 ${cols}`}>
      {items.map((p) => {
        const body = (
          <>
            <div className="relative aspect-[16/8] overflow-hidden">
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes="(min-width: 768px) 36rem, 100vw"
                className="object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <p className="absolute bottom-4 left-5 text-white">
                <span className="block text-3xl font-extrabold tracking-tight sm:text-4xl">{p.short}</span>
                {p.name && <span className="text-sm font-medium text-white/90">{p.name}</span>}
              </p>
            </div>
            <p className="p-6 leading-7 text-slate-700">{p.text}</p>
          </>
        );
        const cls = "group block overflow-hidden rounded-2xl border border-primary-200 bg-white shadow-sm";
        return p.href ? (
          <a key={p.short} href={p.href} className={`${cls} transition hover:-translate-y-1 hover:shadow-xl`}>
            {body}
          </a>
        ) : (
          <article key={p.short} className={cls}>
            {body}
          </article>
        );
      })}
    </div>
  );
}

/** Divided list on a tinted band, arched photo on the right. */
export function BenefitsBand({
  eyebrow,
  title,
  items,
  image,
  badge = icons.award,
}: {
  eyebrow: string;
  title: ReactNode;
  items: readonly { title: string; text?: string }[];
  image: Photo;
  badge?: string;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-primary-50 via-white to-orange-50/60 py-16 sm:py-20">
      <div aria-hidden="true" className="grid-pattern -z-10 opacity-50" />
      <div className="container-page grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="text-sm font-bold tracking-[0.2em] text-primary-600 uppercase">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-secondary sm:text-4xl">{title}</h2>
          <ul className="stagger mt-8">
            {items.map((b, i) => (
              <li key={b.title} style={idx(i)} className="relative border-b border-slate-300 py-4 pl-6 last:border-b-0">
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-0 size-2.5 rounded-full bg-primary-600 ring-4 ring-primary-100"
                />
                <h3 className="font-bold text-secondary">{b.title}</h3>
                {b.text && <p className="mt-1 text-slate-700">{b.text}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden lg:block">
          <div className="sticky top-40">
            <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-full bg-primary-100/70 blur-2xl" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-full rounded-b-[2rem] shadow-2xl ring-8 shadow-primary-900/20 ring-white">
              <Image src={image.src} alt={image.alt} fill sizes="28rem" className="object-cover" />
            </div>
            <span className="absolute top-10 -left-8 grid size-16 place-items-center rounded-2xl bg-white text-primary-600 shadow-xl">
              <Icon path={badge} className="size-8" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** "Who can apply"-style icon cards on white. */
export function AudienceCards({
  title,
  text,
  items,
  iconPaths,
  tint,
}: {
  title: ReactNode;
  text?: ReactNode;
  items: readonly string[];
  iconPaths: string[];
  tint?: boolean;
}) {
  return (
    <section className={`py-16 sm:py-20 ${tint ? "bg-slate-50" : "bg-white"}`}>
      <div className="container-page">
        <Title>{title}</Title>
        {text && <p className="mt-3 max-w-4xl leading-7 text-slate-700">{text}</p>}
        <ul className="stagger mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((t, i) => (
            <li
              key={t}
              style={idx(i % 4)}
              className="group rounded-2xl border border-primary-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/10"
            >
              <span className="grid size-12 place-items-center rounded-xl bg-primary-50 text-primary-600 transition group-hover:bg-primary-600 group-hover:text-white">
                <Icon path={iconPaths[i % iconPaths.length]} className="size-6" />
              </span>
              <p className="mt-4 leading-7 font-medium text-slate-700">{t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Red band: heading, text and chips beside the page's form (`#enquiry`). */
export function ApplyBand({
  title,
  text,
  chips = [],
  extra,
  form,
  wide,
}: {
  title: ReactNode;
  text?: ReactNode;
  chips?: readonly string[];
  extra?: ReactNode;
  form: ReactNode;
  /** Form area below the text at full width, instead of beside it. */
  wide?: boolean;
}) {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-primary-700 via-primary-600 to-primary-800 py-16 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 opacity-10 [background-image:radial-gradient(white_1px,transparent_1px)] [background-size:18px_18px]"
      />
      <div className={`container-page grid gap-10 ${wide ? "" : "lg:grid-cols-[0.9fr_1.1fr] lg:items-center"}`}>
        <div>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          {text && <p className="mt-4 text-lg text-primary-100">{text}</p>}
          {chips.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map((w) => (
                <li key={w} className="rounded-full bg-white/15 px-4 py-1.5 text-sm font-semibold ring-1 ring-white/25">
                  {w}
                </li>
              ))}
            </ul>
          )}
          {extra}
        </div>
        <div id="enquiry" className="scroll-mt-32 text-slate-900">
          {form}
        </div>
      </div>
    </section>
  );
}
