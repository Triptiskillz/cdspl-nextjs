import Link from "next/link";
import { Breadcrumbs } from "./Breadcrumbs";
import { wilp } from "@/lib/content";

/**
 * Shown on the category page and course pages of a category whose admissions are closed
 * (Category.admissionsOpen === false), in place of the programme details and enrol buttons.
 */
export function AdmissionsClosed({
  crumbs,
  title,
}: {
  crumbs: { href: string; label: string }[];
  /** Category or course name, e.g. "Other Courses". */
  title: string;
}) {
  return (
    <>
      <section className="relative isolate overflow-hidden bg-gradient-to-b from-primary-50 to-white">
        <div
          aria-hidden="true"
          className="grid-pattern -z-10 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]"
        />
        <div className="container-page pt-8 pb-16 sm:pb-24">
          <Breadcrumbs items={crumbs} />

          <div className="animate-in mx-auto mt-10 max-w-2xl text-center sm:mt-14">
            <span className="mx-auto grid size-20 place-items-center rounded-3xl bg-white text-primary-600 shadow-xl ring-1 shadow-primary-900/10 ring-primary-100">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-9"
                aria-hidden="true"
              >
                <rect x="4" y="11" width="16" height="10" rx="2" />
                <path d="M8 11V7a4 4 0 0 1 8 0v4" />
              </svg>
            </span>
            <p className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-600 px-4 py-1.5 text-sm font-semibold text-white">
              <span
                className="size-2 rounded-full bg-white"
                aria-hidden="true"
              />
              Admissions closed
            </p>
            <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-secondary sm:text-5xl">
              {title}
            </h1>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              This programme is no longer accepting applications. Explore our
              other WILP programmes, or talk to a counsellor to find the right
              option for you.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={wilp.path}
                className="btn-primary group gap-2 px-6 py-3"
              >
                Explore open programmes
                <span
                  className="transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >
                  →
                </span>
              </Link>
              <Link href="/contact" className="btn-secondary px-6 py-3">
                Talk to a counsellor
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
