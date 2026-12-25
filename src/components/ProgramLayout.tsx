import type { ReactNode } from "react";
import Image from "next/image";
import { Icon, icons } from "./Icon";
import { idx } from "./SectionHeading";

// Shared building blocks for the "More" pages (Scholarship, Campus Connect, Channel Partner, CSR, Talent Hiring):
// photo banner → full-width sections, one after another (Panel) → benefits band → audience cards → form card (FormSection).

type Photo = { src: string; alt: string };

/** Space above and below every section on these pages. */
const pad = "py-8 sm:py-10";

/** Wraps a "More" page: gives the sections shared with other pages (`.section`) the same tighter spacing as `pad`. */
export function MorePage({ children }: { children: ReactNode }) {
  return <div className="[&_.section]:py-8 sm:[&_.section]:py-10">{children}</div>;
}

/** Red sub-heading used inside sections. */
export function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-2xl font-bold tracking-tight text-primary-700 sm:text-3xl ${className}`}>{children}</h2>;
}

/** One full-width page section. `id` makes it linkable (`#id`); alternate `tint` to separate neighbours. */
export function Panel({
  id,
  tint,
  children,
}: {
  id: string;
  tint?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} className={`relative isolate scroll-mt-16 overflow-hidden ${tint ? "bg-slate-50" : "bg-white"}`}>
      <div className={`container-page ${pad}`}>{children}</div>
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

/** Text beside a photo; `highlight` is a closing line in a soft red box, or just bold text with `plainHighlight`. */
export function SplitText({
  heading,
  children,
  highlight,
  plainHighlight,
  image,
  reverse,
}: {
  heading?: ReactNode;
  children: ReactNode;
  highlight?: ReactNode;
  plainHighlight?: boolean;
  image: Photo;
  reverse?: boolean;
}) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
      <div className={reverse ? "lg:order-2" : ""}>
        {heading && <h3 className="text-xl font-bold text-secondary">{heading}</h3>}
        <div className={`space-y-4 leading-7 text-slate-700 ${heading ? "mt-4" : ""}`}>{children}</div>
        {highlight && (
          <p className={plainHighlight ? "mt-4 leading-7 font-semibold text-secondary" : "callout mt-6 leading-7"}>{highlight}</p>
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

/** Numbered photo steps (`images`: one per step, in order) joined by a dotted line: all in one row on desktop, a vertical timeline on smaller screens. */
export function Steps({
  items,
  images,
}: {
  items: readonly { title: string; text: string }[];
  images: readonly Photo[];
}) {
  return (
    <ol className="lg:flex">
      {items.map((st, i) => (
        <li
          key={st.title}
          className="relative flex gap-5 pb-10 last:pb-0 lg:min-w-0 lg:flex-1 lg:flex-col lg:items-center lg:gap-4 lg:px-2.5 lg:pb-0 lg:text-center"
        >
          {/* Dotted line from this photo to the next one */}
          {i < items.length - 1 && (
            <span
              aria-hidden="true"
              className="absolute top-[5.5rem] bottom-2 left-10 -translate-x-1/2 border-l-4 border-dotted border-primary-300 lg:top-12 lg:bottom-auto lg:left-[calc(50%+3.75rem)] lg:w-[calc(100%-7.5rem)] xl:top-14 xl:left-[calc(50%+4.25rem)] xl:w-[calc(100%-8.5rem)] lg:translate-x-0 lg:-translate-y-1/2 lg:border-t-4 lg:border-l-0"
            />
          )}
          <div className="relative size-20 shrink-0 lg:size-24 xl:size-28">
            <Image
              src={images[i].src}
              alt={images[i].alt}
              fill
              sizes="14rem"
              className="rounded-full object-cover shadow-lg ring-4 shadow-primary-900/20 ring-primary-100"
            />
            <span className="absolute -top-1 -left-1 grid size-8 place-items-center rounded-full bg-primary-600 text-sm font-bold text-white ring-2 ring-white">
              {i + 1}
            </span>
          </div>
          <div className="min-w-0 pt-1 lg:pt-0">
            <h3 className="font-bold text-secondary">{st.title}</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">{st.text}</p>
          </div>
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
  // A long list with descriptions would run far past the photo in one column.
  const split = items.length > 6 && items.some((b) => b.text);
  return (
    <section
      className={`relative isolate overflow-hidden bg-gradient-to-br from-primary-50 via-white to-orange-50/60 ${pad}`}
    >
      <div aria-hidden="true" className="grid-pattern -z-10 opacity-50" />
      <div className="container-page grid gap-12 lg:grid-cols-[1.25fr_0.75fr]">
        <div>
          <p className="text-sm font-bold tracking-[0.2em] text-primary-600 uppercase">{eyebrow}</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-secondary sm:text-4xl">{title}</h2>
          <ul className={`stagger ${split ? "mt-5 grid sm:grid-cols-2 sm:gap-x-8" : "mt-8"}`}>
            {items.map((b, i) => (
              <li key={b.title} style={idx(i)} className={`relative border-b border-slate-300 py-4 pl-6 last:border-b-0 ${split ? "sm:nth-last-2:border-b-0" : ""}`}>
                <span
                  aria-hidden="true"
                  className="absolute top-6 left-0 size-2.5 rounded-full bg-primary-600 ring-4 ring-primary-100"
                />
                <h3 className="font-bold text-secondary">{b.title}</h3>
                {b.text && <p className={`mt-1 text-slate-700 ${split ? "text-sm leading-6" : ""}`}>{b.text}</p>}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative hidden lg:block">
          <div className="sticky top-40">
            <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-full bg-primary-100/70 blur-2xl" />
            <div className="relative aspect-[3/4] overflow-hidden rounded-t-[13rem] rounded-b-[2rem] shadow-2xl ring-8 shadow-primary-900/20 ring-white">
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

/** "Who can apply"-style cards: a 3D illustration (public/…/3d) above each point. `art` is in the order of `items`. */
export function AudienceCards({
  title,
  text,
  items,
  art,
}: {
  title: ReactNode;
  text?: ReactNode;
  items: readonly string[];
  art: readonly string[];
}) {
  return (
    <section className={`${pad} bg-white`}>
      <div className="container-page">
        <Title>{title}</Title>
        {text && <p className="mt-3 max-w-4xl leading-7 text-slate-700">{text}</p>}
        <ul className="stagger mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((t, i) => (
            <li
              key={t}
              style={idx(i % 4)}
              className="group flex items-center gap-3 rounded-2xl border border-primary-100 bg-gradient-to-b from-primary-50/60 to-white px-3 py-2 transition duration-300 hover:-translate-y-1 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-900/10 sm:block sm:px-4 sm:pt-1 sm:pb-4"
            >
              <Image
                src={art[i]}
                alt=""
                width={220}
                height={252}
                className="h-auto w-16 shrink-0 transition duration-300 group-hover:scale-105 sm:mx-auto sm:w-24"
              />
              <p className="text-sm leading-5 font-medium text-slate-700 sm:text-center sm:text-balance">{t}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Who can join"-style cards: a 3D icon (public/…/3d) in a circle over a soft red band, and a label. */
export function IconAudience({
  eyebrow,
  title,
  text,
  items,
}: {
  eyebrow: string;
  title: ReactNode;
  text?: ReactNode;
  items: readonly { label: string; icon: string }[];
}) {
  return (
    <section className={`${pad} relative isolate overflow-hidden bg-gradient-to-b from-white to-primary-50`}>
      <div aria-hidden="true" className="grid-pattern -z-10 opacity-40" />
      <div className="container-page">
        <p className="eyebrow">{eyebrow}</p>
        <Title className="mt-2">{title}</Title>
        {text && <p className="mt-3 max-w-4xl leading-7 text-slate-700">{text}</p>}
        <ul className="stagger mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {items.map((t, i) => (
            <li
              key={t.label}
              style={idx(i % 4)}
              className="group overflow-hidden rounded-3xl bg-white text-center shadow-sm ring-1 ring-primary-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary-900/10 hover:ring-primary-300"
            >
              <div aria-hidden="true" className="h-16 bg-gradient-to-br from-primary-100 to-primary-200 sm:h-20" />
              <div className="relative px-3 pb-4 sm:px-5 sm:pb-5">
                <span className="mx-auto -mt-12 grid size-24 place-items-center rounded-full bg-white shadow-lg ring-4 shadow-primary-900/15 ring-white sm:-mt-16 sm:size-32">
                  <Image
                    src={t.icon}
                    alt=""
                    width={220}
                    height={252}
                    className="h-auto w-[4.5rem] -translate-y-1.5 transition duration-300 group-hover:scale-110 sm:w-24"
                  />
                </span>
                <h3 className="mx-auto mt-2 max-w-48 text-sm leading-tight font-bold text-balance text-secondary sm:text-base sm:leading-tight">
                  {t.label}
                </h3>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Section around a page's form(s): centred heading on a soft wash, then FormCards. */
export function FormSection({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children: ReactNode }) {
  return (
    <section
      id="enquiry"
      className="section relative isolate scroll-mt-16 overflow-hidden bg-gradient-to-b from-white to-primary-50"
    >
      <div aria-hidden="true" className="grid-pattern -z-10 opacity-40" />
      <div className="container-page">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="heading mt-2">{title}</h2>
        </div>
        <div className="mt-8 space-y-8">{children}</div>
      </div>
    </section>
  );
}

/** Photo with text and ticked points beside a form. Pass `<EnquiryForm bare />` as children; `reverse` puts the photo on the right. */
export function FormCard({
  id,
  audience,
  label,
  text,
  points,
  image,
  focus = "",
  extra,
  reverse,
  children,
}: {
  id?: string;
  audience: string;
  label: string;
  text: ReactNode;
  points: readonly string[];
  image: Photo;
  /** Tailwind object-position class, to keep faces in view above the text. */
  focus?: string;
  /** Below the points, e.g. links. */
  extra?: ReactNode;
  reverse?: boolean;
  children: ReactNode;
}) {
  return (
    <article
      id={id}
      className={`grid scroll-mt-24 overflow-hidden rounded-3xl bg-white shadow-xl ring-1 shadow-primary-900/10 ring-primary-100 ${
        reverse ? "lg:grid-cols-[1.2fr_0.8fr]" : "lg:grid-cols-[0.8fr_1.2fr]"
      }`}
    >
      <div
        className={`relative isolate flex min-h-[29rem] flex-col justify-end p-6 pt-52 text-white sm:p-8 sm:pt-52 lg:pt-32 ${reverse ? "lg:order-2" : ""}`}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 32rem, 100vw"
          className={`-z-20 object-cover ${focus}`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950 from-15% via-primary-900/80 via-50% to-transparent to-75% max-lg:via-65% max-lg:to-90%"
        />
        <p className="w-fit rounded-full bg-white px-3 py-1 text-sm font-semibold text-primary-700">{audience}</p>
        <h3 className="mt-3 text-3xl font-bold tracking-tight">{label}</h3>
        <p className="mt-2 leading-7 text-white/90">{text}</p>
        <ul className="mt-5 space-y-2.5 border-t border-white/20 pt-5">
          {points.map((p) => (
            <li key={p} className="flex gap-3 text-sm font-medium">
              <Icon path={icons.check} className="size-5 shrink-0 text-primary-200" />
              {p}
            </li>
          ))}
        </ul>
        {extra}
      </div>
      <div className="p-6 sm:p-8 lg:p-10">{children}</div>
    </article>
  );
}
