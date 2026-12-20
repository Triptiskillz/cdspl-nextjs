import { ContactForms } from "@/components/ContactForms";
import { icons } from "@/components/Icon";
import { infoMetadata } from "@/components/InfoPage";
import { PageTabs } from "@/components/PageTabs";
import { ApplyBand, BenefitsBand, Panel, PhotoBanner, SplitText, Title } from "@/components/ProgramLayout";
import { StickyCta } from "@/components/StickyCta";
import { TalentSections } from "@/components/TalentSections";
import { moreImages } from "@/lib/images";
import { talentAbout, talentServices } from "@/lib/talent";

export const metadata = infoMetadata("talent-hiring-solutions");

// Talent Hiring Solutions, in the Scholarship Program layout (ProgramLayout.tsx): a tab per service from the client's
// document, then industries, clients and results, and the hire / apply forms in the red band.

const img = moreImages["talent-hiring-solutions"];
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const cta = { href: "#hire", label: "Hire Talent" };

// Employers post a requirement; job seekers apply — one card, two tabs.
const formTabs = [
  { type: "employer" as const, label: "Hire talent", hash: "hire" },
  { type: "jobseeker" as const, label: "Apply for a job", hash: "apply" },
];

export default function TalentHiringPage() {
  return (
    <>
      <PhotoBanner
        eyebrow="Talent Hiring Solutions"
        title="Building Stronger Teams. Empowering Businesses."
        motto="Connecting Talent with Opportunities."
        text={talentAbout.paragraphs[0]}
        image={img.banner}
        cta={cta}
      />

      <PageTabs
        label="Talent hiring services"
        action={cta}
        tabs={[
          {
            id: "overview",
            label: "Who We Are",
            panel: (
              <Panel>
                <Title>Who We Are</Title>
                <div className="mt-8">
                  <SplitText highlight={talentAbout.mission} image={img.overview}>
                    {talentAbout.paragraphs.slice(1).map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </SplitText>
                </div>
              </Panel>
            ),
          },
          ...talentServices.map((s, i) => ({
            id: slug(s.title),
            label: s.title,
            panel: (
              <Panel>
                <Title>{s.title}</Title>
                {s.tagline && <p className="mt-3 text-lg font-semibold text-secondary">{s.tagline}</p>}
                <div className="mt-8">
                  <SplitText image={img.services[i] ?? img.overview} highlight={s.objective}>
                    {s.paragraphs.map((t) => (
                      <p key={t}>{t}</p>
                    ))}
                  </SplitText>
                </div>
              </Panel>
            ),
          })),
        ]}
      />

      <BenefitsBand
        eyebrow="Our Talent Hiring Services"
        title="End-to-end hiring & workforce solutions"
        items={talentServices.map((s) => ({ title: s.title, text: s.tagline }))}
        image={img.benefits}
        badge={icons.briefcase}
      />

      <TalentSections />

      <ApplyBand
        title="Hire talent or find your next job"
        text="Employers: post a requirement. Job seekers: apply with your CV. We reply within one working day."
        chips={talentServices.map((s) => s.title)}
        form={<ContactForms tabs={formTabs} onDark />}
      />

      <StickyCta label="Hire talent / Apply" />
    </>
  );
}
