import type { Metadata } from "next";
import { ContactForms } from "@/components/ContactForms";
import { Icon, icons } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { getCourses } from "@/lib/content";
import { morePages } from "@/lib/pages";
import { fullAddress, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Get in touch with ${siteConfig.name} for WILP programme enquiries, admissions and support.`,
  alternates: { canonical: "/contact" },
  openGraph: { url: "/contact" },
};

const mapQuery = encodeURIComponent(fullAddress());

export default function ContactPage() {
  const contacts = [
    { icon: icons.cap, title: "Admission", value: siteConfig.admissionEmail, href: `mailto:${siteConfig.admissionEmail}` },
    { icon: icons.mail, title: "All enquiries", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
    { icon: icons.phone, title: "Call us", value: siteConfig.phone, href: `tel:${siteConfig.phoneHref}` },
    {
      icon: icons.pin,
      title: siteConfig.address.label,
      value: fullAddress(),
      href: `https://www.google.com/maps/search/?api=1&query=${mapQuery}`,
      external: true,
    },
  ];

  const tabs = [
    {
      type: "wilp" as const,
      label: "WILP Program Enquiry",
      text: "Ask about any of our Work Integrated Learning programmes — fees, eligibility, admission and more.",
      options: getCourses().map((c) => c.title),
    },
    {
      type: "other" as const,
      label: "Other Enquiry",
      text: "Hiring, partnerships, scholarships, CSR and everything else.",
      // Everything under the "More" menu, plus a catch-all.
      options: [...Object.values(morePages).map((p) => p.label), "Other"],
    },
  ];

  return (
    <>
      <PageHero
        crumbs={[{ href: "/contact", label: "Contact us" }]}
        eyebrow="We're here to help"
        title={
          <>
            Let&apos;s <span className="text-gradient">talk</span>
          </>
        }
        intro="Questions about admissions, a WILP programme, hiring or partnerships? Send us an enquiry and our team will get back to you."
      />

      <section className="section pt-4 sm:pt-6">
        <div className="container-page grid items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-12">
          {/* Contact details */}
          <aside className="reveal relative isolate overflow-hidden rounded-3xl bg-secondary p-6 text-white shadow-2xl shadow-slate-900/20 sm:p-8 lg:sticky lg:top-28">
            <div aria-hidden="true" className="absolute -top-24 -right-24 -z-10 size-64 rounded-full bg-primary-600/40 blur-3xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -left-24 -z-10 size-64 rounded-full bg-orange-500/20 blur-3xl" />
            <h2 className="text-2xl font-bold">Get in touch</h2>
            <p className="mt-2 text-sm leading-6 text-slate-300">Reach us directly by email or phone, or visit our corporate office.</p>
            <ul className="mt-8 space-y-3">
              {contacts.map((c) => (
                <li key={c.title}>
                  <a
                    href={c.href}
                    {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition hover:border-primary-400/50 hover:bg-white/10"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-primary-500 to-primary-800 shadow-lg shadow-black/30 transition duration-300 group-hover:scale-110 group-hover:-rotate-6">
                      <Icon path={c.icon} className="size-5" />
                    </span>
                    <span className="min-w-0 pt-0.5">
                      <span className="block text-xs font-medium tracking-wide text-slate-400 uppercase">{c.title}</span>
                      <span className="mt-0.5 block font-semibold [overflow-wrap:anywhere] text-white group-hover:text-primary-300">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* Enquiry forms */}
          <div>
            <h2 className="mb-5 text-2xl font-bold text-secondary sm:text-3xl">
              Send us an <span className="text-gradient">enquiry</span>
            </h2>
            <ContactForms tabs={tabs} />
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="pb-16 sm:pb-24" aria-labelledby="find-us">
        <div className="container-page">
          <h2 id="find-us" className="heading">
            Find <span className="text-gradient">us</span>
          </h2>
          <div className="reveal relative mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-2xl shadow-slate-900/5">
            <iframe
              title={`Map showing the ${siteConfig.name} ${siteConfig.address.label}`}
              src={`https://maps.google.com/maps?q=${mapQuery}&z=16&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="block h-[24rem] w-full border-0 sm:h-[30rem]"
            />
            <div className="border-t border-slate-200 bg-white p-5 sm:absolute sm:bottom-6 sm:left-6 sm:max-w-sm sm:rounded-2xl sm:border sm:shadow-xl">
              <p className="flex items-center gap-2 font-semibold text-secondary">
                <Icon path={icons.pin} className="size-5 text-primary-600" />
                {siteConfig.address.label}
              </p>
              <p className="mt-1 text-sm leading-6 text-slate-600">{fullAddress()}</p>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary group mt-4 gap-2"
              >
                Get directions
                <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
