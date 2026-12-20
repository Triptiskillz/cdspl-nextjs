import { moreImages } from "@/lib/images";
import { morePages } from "@/lib/pages";
import { csrAbout, csrHero, csrPartner, csrPrograms, csrProgramsTitle, csrVision } from "@/lib/csr";
import { EnquiryForm } from "./EnquiryForm";
import { Icon, icons } from "./Icon";
import { PageTabs } from "./PageTabs";
import { ApplyBand, BenefitsBand, Panel, PhotoBanner, Pillars, SplitText, TickList, Title } from "./ProgramLayout";
import { StickyCta } from "./StickyCta";

// CSR Activities page, in the Scholarship Program layout (ProgramLayout.tsx). From "CSR Activities.docx": a tab for
// each of the three programmes, a dedicated VHEDC partner tab, and the vision beside the contact form.

const programIcons = [icons.book, icons.layers, icons.briefcase];
const img = moreImages["csr-activities"];
const programImages = [img.education, img.skilling, img.employability];
const page = morePages["csr-activities"];
const cta = { href: "#enquiry", label: page.formTitle };

export function CsrPage() {
  return (
    <>
      <PhotoBanner
        eyebrow={csrHero.title}
        title={csrHero.tagline}
        motto={csrVision.closing.join(" ")}
        text={csrAbout[0]}
        image={img.banner}
        cta={cta}
      />

      <PageTabs
        label="CSR programmes"
        action={cta}
        tabs={[
          {
            id: "overview",
            label: "Overview",
            panel: (
              <Panel>
                <Title>{csrProgramsTitle}</Title>
                <p className="mt-4 max-w-5xl text-lg leading-8 text-slate-700">{csrAbout[1]}</p>
                <div className="mt-8">
                  <Pillars
                    cols="lg:grid-cols-3"
                    items={csrPrograms.map((p) => ({ title: p.name, text: p.title }))}
                    iconPaths={programIcons}
                  />
                </div>
              </Panel>
            ),
          },
          ...csrPrograms.map((p, i) => ({
            id: p.id,
            label: p.name,
            panel: (
              <Panel>
                <p className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1 text-sm font-semibold text-primary-700">
                  <Icon path={programIcons[i]} className="size-4" /> {p.name}
                </p>
                <Title className="mt-4">{p.title}</Title>
                <div className="mt-8">
                  <SplitText image={programImages[i]}>
                    <p className="text-lg leading-8">{p.text}</p>
                    <p className="font-semibold text-secondary">{p.listTitle}</p>
                    <TickList items={p.points} />
                  </SplitText>
                </div>
              </Panel>
            ),
          })),
          {
            id: "partner",
            label: "Implementation Partner",
            panel: (
              <Panel>
                <Title>{csrPartner.heading}</Title>
                <div className="mt-8 grid gap-8 md:grid-cols-[auto_1fr] md:items-center md:gap-12">
                  <div className="mx-auto grid size-40 place-items-center rounded-full bg-white shadow-xl ring-8 shadow-primary-900/10 ring-primary-100 sm:size-48">
                    <span className="text-center">
                      <span className="block text-3xl font-extrabold tracking-tight text-primary-600 sm:text-4xl">
                        {csrPartner.short}
                      </span>
                      <span className="mt-1 block text-xs font-semibold tracking-widest text-slate-500 uppercase">NGO</span>
                    </span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-secondary">{csrPartner.name}</h3>
                    {[...csrPartner.paragraphs, csrAbout[2]].map((t) => (
                      <p key={t} className="mt-4 leading-7 text-slate-700">
                        {t}
                      </p>
                    ))}
                  </div>
                </div>
              </Panel>
            ),
          },
        ]}
      />

      <BenefitsBand
        eyebrow={csrProgramsTitle}
        title={csrHero.tagline}
        items={csrPrograms.map((p) => ({ title: `${p.name} — ${p.title}`, text: p.text }))}
        image={img.benefits}
        badge={icons.heart}
      />

      <ApplyBand
        title={csrVision.heading}
        text={csrVision.text}
        chips={csrVision.closing}
        form={<EnquiryForm type="general" />}
      />

      <StickyCta label={page.formTitle} />
    </>
  );
}
