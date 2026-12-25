import { EnquiryForm } from "@/components/EnquiryForm";
import { icons } from "@/components/Icon";
import { infoMetadata } from "@/components/InfoPage";
import { ApplyBand, BenefitsBand, Panel, PhotoBanner, SplitText, Title } from "@/components/ProgramLayout";
import { StickyCta } from "@/components/StickyCta";
import { TalentSections } from "@/components/TalentSections";
import { moreImages } from "@/lib/images";
import { talentAbout, talentServices } from "@/lib/talent";

export const metadata = infoMetadata("talent-hiring-solutions");

// Talent Hiring Solutions, in the Scholarship Program layout (ProgramLayout.tsx): a section per service from the client's
// document, then industries, clients and results, and the hire / apply forms in the red band.

const img = moreImages["talent-hiring-solutions"];
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const cta = { href: "#hire", label: "Hire Talent" };

// Employers post a requirement; job seekers apply — two forms, both on show.
const forms = [
  { type: "employer" as const, label: "Hire Talent", hash: "hire" },
  { type: "jobseeker" as const, label: "Apply for a Job", hash: "apply" },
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

      <Panel id="overview">
        <Title>Who We Are</Title>
        <div className="mt-8">
          <SplitText highlight={`Our Mission: ${talentAbout.mission}`} image={img.overview}>
            {talentAbout.paragraphs.slice(1).map((t) => (
              <p key={t}>{t}</p>
            ))}
          </SplitText>
        </div>
      </Panel>

      <BenefitsBand
        eyebrow="Our Talent Hiring Services"
        title="Explore our six specialized hiring and workforce management solutions."
        items={talentServices.map((s) => ({ title: s.title, text: s.tagline }))}
        image={img.benefits}
        badge={icons.briefcase}
      />

      {talentServices.map((s, i) => (
        <Panel key={s.title} id={slug(s.title)} tint={i % 2 === 1}>
          <Title>{s.title}</Title>
          {s.tagline && <p className="mt-3 text-lg font-semibold text-secondary">{s.tagline}</p>}
          <div className="mt-8">
            <SplitText image={img.services[i] ?? img.overview} highlight={s.objective && `Our Objective: ${s.objective}`} reverse={i % 2 === 1}>
              {s.paragraphs.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </SplitText>
          </div>
        </Panel>
      ))}

      <TalentSections />

      <ApplyBand
        title="Hire talent or find your next job"
        text="Employers: post a requirement. Job seekers: apply with your CV. We reply within one working day."
        chips={talentServices.map((s) => s.title)}
        wide
        form={
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-8">
            {forms.map((f) => (
              <div key={f.type} id={f.hash} className="scroll-mt-28">
                <h3 className="mb-4 text-2xl font-bold text-white">{f.label}</h3>
                <EnquiryForm type={f.type} />
              </div>
            ))}
          </div>
        }
      />

      <StickyCta label="Hire talent / Apply" />
    </>
  );
}
