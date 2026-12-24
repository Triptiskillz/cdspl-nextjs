import Image from "next/image";
import { Icon, icons } from "./Icon";
import { CheckList, h2, MottoPills, Note, OverviewTable } from "./JobDiplomaSections";
import { mswImages } from "@/lib/images";
import type { mswDoc } from "@/lib/jobMsw";

function Photo({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="reveal relative mt-6 aspect-[2/1] overflow-hidden rounded-3xl shadow-lg shadow-primary-900/10">
      <Image src={src} alt={alt} fill sizes="(min-width: 1024px) 50rem, 100vw" className="object-cover" />
    </div>
  );
}

/** Main column of the MSW course page (copy in lib/jobMsw.ts). */
export function MswArticle({ doc }: { doc: typeof mswDoc }) {
  return (
    <article className="min-w-0 space-y-16 lg:col-span-2">
      <section className="space-y-5">
        <MottoPills items={doc.motto} />
        {doc.intro.map((t) => (
          <p key={t} className="text-lg leading-8 text-slate-600">
            {t}
          </p>
        ))}
        <p className="border-l-4 border-primary-600 pl-5 text-xl font-bold text-secondary">{doc.callout}</p>
      </section>

      <section>
        <h2 className={h2}>
          MSW program <span className="text-gradient">highlights</span>
        </h2>
        <OverviewTable rows={doc.overview} />
      </section>

      <section>
        <h2 className={h2}>
          Job opportunities in <span className="text-gradient">your home location</span>
        </h2>
        <Photo {...mswImages.homeLocation} />
        <div className="mt-6 space-y-4 leading-7 text-slate-600">
          {doc.homeLocation.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <h3 className="mt-6 font-bold text-secondary">Benefits</h3>
        <CheckList items={doc.homeLocation.benefits} />
        <Note>{doc.homeLocation.note}</Note>
      </section>

      <section>
        <h2 className={h2}>
          Industry &amp; <span className="text-gradient">employment sectors</span>
        </h2>
        <Photo {...mswImages.sectors} />
        <p className="mt-6 leading-7 text-slate-600">{doc.careers.sectorsIntro}</p>
        <h3 className="mt-6 font-bold text-secondary">Potential employment sectors</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {doc.careers.sectors.map((s) => (
            <li
              key={s}
              className="rounded-full bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700 ring-1 ring-primary-100"
            >
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={h2}>
          Job profiles &amp; <span className="text-gradient">career opportunities</span>
        </h2>
        <p className="mt-3 leading-7 text-slate-600">{doc.careers.rolesIntro}</p>
        <ul className="mt-6 grid gap-x-6 gap-y-2.5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-6">
          {doc.careers.roles.map((r) => (
            <li key={r} className="flex items-center gap-2.5 text-slate-700">
              <Icon path={icons.briefcase} className="size-4 shrink-0 text-primary-600" />
              {r}
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className={h2}>
          Salary &amp; <span className="text-gradient">financial benefits</span>
        </h2>
        <p className="mt-3 leading-7 text-slate-600">{doc.salary.intro}</p>
        <div className="mt-6 rounded-3xl bg-secondary p-6 text-white sm:p-8">
          <p className="text-sm text-slate-300">{doc.salary.label}</p>
          <p className="mt-1 text-3xl font-extrabold sm:text-4xl">{doc.salary.amount}</p>
          <p className="mt-4 leading-7 text-slate-300">{doc.salary.text}</p>
        </div>
        <h3 className="mt-6 font-bold text-secondary">Key financial advantages</h3>
        <CheckList items={doc.salary.advantages} />
        <Note>{doc.salary.note}</Note>
      </section>

      <section className="reveal rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50/80 to-white p-6 sm:p-8">
        <h2 className={h2}>
          Eligibility <span className="text-gradient">criteria</span>
        </h2>
        <p className="mt-4 leading-7 text-slate-700">{doc.eligibility.intro}</p>
        <CheckList items={doc.eligibility.points} />
        <p className="mt-5 text-sm leading-6 text-slate-600">{doc.eligibility.note}</p>
      </section>

      <section>
        <h2 className={h2}>
          Why choose <span className="text-gradient">MySkillsversity?</span>
        </h2>
        <div className="mt-4 space-y-4 leading-7 text-slate-600">
          {doc.why.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <h3 className="mt-6 font-bold text-secondary">What makes our program different?</h3>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2">
          {doc.why.points.map((p) => (
            <li
              key={p}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-gradient-to-br from-white to-slate-50 px-4 py-3 text-sm font-semibold text-secondary"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary-600/10 text-primary-600">
                <Icon path={icons.check} className="size-4" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
