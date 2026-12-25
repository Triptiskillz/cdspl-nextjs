import { CountUp } from "./CountUp";
import { IndustriesServed, OurClients } from "./IndustriesAndClients";
import { talentResults } from "@/lib/site";

/** Lower sections of /talent-hiring-solutions: industries served, clients and success stories. */
export function TalentSections() {
  return (
    <>
      <IndustriesServed cta={{ href: "#hire", label: "Post a Requirement" }} />
      <OurClients />

      {/* Success Stories — compact stat band */}
      <section className="pb-8 sm:pb-10">
        <div className="container-page">
          <div className="bg-animated relative isolate overflow-hidden rounded-3xl px-6 py-8 text-white shadow-xl shadow-primary-900/25 sm:px-10">
            <div aria-hidden="true" className="grid-pattern -z-10 opacity-25" />
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <div className="shrink-0 lg:w-56">
                <p className="text-xs font-semibold tracking-wide text-primary-100 uppercase">Success stories</p>
                <h2 className="mt-1 text-2xl font-bold tracking-tight">Our results in numbers</h2>
              </div>
              <dl className="grid flex-1 grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:grid-cols-5 lg:border-l lg:border-white/20 lg:pl-10">
                {talentResults.map((r) => (
                  <div key={r.label} className="flex flex-col-reverse">
                    <dt className="text-xs text-primary-100 sm:text-sm">{r.label}</dt>
                    <dd className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                      <CountUp value={r.value} />
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

    </>
  );
}
