import Image from "next/image";
import Link from "next/link";
import { images } from "@/lib/images";
import { siteConfig, universityPartners } from "@/lib/site";

const points = [
  "One-to-one guidance from expert counsellors",
  "Eligibility, fees and scholarship advice",
  "A programme plan that fits your work schedule",
];

/** Closing call-to-action band, shared by the home page and inner pages. */
export function CtaBand({
  eyebrow = "Free counselling",
  title = (
    <>
      Ready to Start Your <span className="text-gradient">Journey?</span>
    </>
  ),
  text = "Talk to our counsellors and find the right programme for your goals — no cost, no commitment.",
  className = "pb-16 sm:pb-24",
  showPartners = true,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  text?: string;
  /** Section spacing; use "py-16 sm:py-24" when nothing padded sits above. */
  className?: string;
  /** The floating "university partners" badge on the photo (hidden on the blog pages). */
  showPartners?: boolean;
}) {
  return (
      <section className={className}>
        <div className="container-page">
          <div className="reveal relative isolate grid overflow-hidden rounded-[2rem] bg-secondary text-white shadow-2xl shadow-primary-950/30 lg:grid-cols-2">
            <div aria-hidden="true" className="absolute -top-40 -left-40 -z-10 size-[30rem] rounded-full bg-primary-600/40 blur-3xl" />
            <div aria-hidden="true" className="grid-pattern -z-10 opacity-20" />

            <div className="px-6 py-14 sm:px-12 sm:py-16 lg:py-20">
              <p className="text-sm font-semibold tracking-wide text-primary-400 uppercase">{eyebrow}</p>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl">
                {title}
              </h2>
              <p className="mt-5 max-w-md text-lg leading-8 text-slate-300">
                {text}
              </p>
              <ul className="mt-8 space-y-3">
                {points.map(
                  (item) => (
                    <li key={item} className="flex items-center gap-3 text-slate-200">
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-primary-600/20 text-sm text-primary-400 ring-1 ring-primary-500/40">
                        ✓
                      </span>
                      {item}
                    </li>
                  ),
                )}
              </ul>
              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="btn-primary group gap-2 px-7 py-3.5 text-base">
                  Get free counselling
                  <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
                </Link>
                <a
                  href={`tel:${siteConfig.phoneHref}`}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/10"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-5" aria-hidden="true">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" />
                  </svg>
                  Call us
                </a>
              </div>
            </div>

            <div className="relative min-h-72 lg:min-h-full">
              <Image src={images.cta.src} alt={images.cta.alt} fill sizes="(min-width: 1024px) 40rem, 100vw" className="object-cover" />
              <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-secondary via-secondary/20 to-transparent lg:bg-gradient-to-r" />
              {showPartners && (
                <div
                  className="absolute bottom-6 left-6 flex items-center gap-3 rounded-2xl border border-white/20 bg-white/10 px-4 py-3 backdrop-blur-md lg:bottom-10 lg:left-auto lg:right-10"
                  style={{ animation: "float 8s ease-in-out infinite" }}
                >
                  <div className="flex -space-x-2">
                    {universityPartners.slice(0, 3).map((u) => (
                      <span key={u.name} className="relative size-9 overflow-hidden rounded-full bg-white ring-2 ring-secondary">
                        <Image src={u.logo} alt="" fill sizes="36px" className="object-contain p-0.5" />
                      </span>
                    ))}
                  </div>
                  <div>
                    <p className="text-sm leading-tight font-bold">4 university partners</p>
                    <p className="text-xs text-slate-300">UGC / AICTE approved</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
  );
}
