import { EnquiryForm } from "@/components/EnquiryForm";
import { FormTabs } from "@/components/FormTabs";
import { icons } from "@/components/Icon";
import { infoMetadata } from "@/components/InfoPage";
import { BenefitsBand, FormCard, FormSection, MorePage, Panel, PhotoBanner, SplitText, Title } from "@/components/ProgramLayout";
import { StickyCta } from "@/components/StickyCta";
import { TalentSections } from "@/components/TalentSections";
import { moreImages } from "@/lib/images";
import { industries } from "@/lib/site";
import { talentAbout, talentServices } from "@/lib/talent";

export const metadata = infoMetadata("talent-hiring-solutions");

// Talent Hiring Solutions, in the Scholarship Program layout (ProgramLayout.tsx): a section per service from the client's
// document, then industries, clients and results, and the hire / apply forms in two tabs.

const img = moreImages["talent-hiring-solutions"];
const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const cta = { href: "#hire", label: "Hire Talent" };

// Employers post a requirement; job seekers apply — two forms, one tab each.
const forms = [
  {
    type: "employer" as const,
    hash: "hire",
    audience: "For Employers",
    label: "Hire Talent",
    text: "Tell us who you need and we'll find the right people.",
    points: ["Permanent, contract and campus hiring", "Specialized BFSI recruitment", "Sourcing, screening and interview support"],
    image: img.hire,
    focus: "object-[60%_0%]",
  },
  {
    type: "jobseeker" as const,
    hash: "apply",
    audience: "For Job Seekers",
    label: "Apply for a Job",
    text: "Share your details and CV to find your next role.",
    points: [`Roles across ${industries.length} industries`, "Freshers and experienced candidates", "Support from screening to joining"],
    image: img.apply,
    focus: "object-[85%_0%]",
  },
];

export default function TalentHiringPage() {
  return (
    <MorePage>
      <PhotoBanner
        eyebrow="Talent Hiring Solutions"
        title="Building Stronger Teams. Empowering Businesses."
        motto="Connecting Talent with Opportunities."
        text={talentAbout.paragraphs[0]}
        image={img.banner}
        cta={cta}
      />

      <Panel id="overview">
        <SplitText plainHighlight highlight={`Our Mission: ${talentAbout.mission}`} image={img.overview}>
          <Title>Who We Are</Title>
          {talentAbout.paragraphs.slice(1).map((t) => (
            <p key={t}>{t}</p>
          ))}
        </SplitText>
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
          <SplitText image={img.services[i] ?? img.overview} highlight={s.objective && `Our Objective: ${s.objective}`} reverse={i % 2 === 1}>
            <Title>{s.title}</Title>
            {s.tagline && <p className="text-lg font-semibold text-secondary">{s.tagline}</p>}
            {s.paragraphs.map((t) => (
              <p key={t}>{t}</p>
            ))}
          </SplitText>
        </Panel>
      ))}

      <TalentSections />

      <FormSection
        eyebrow="Get Started"
        title={
          <>
            Hire Talent or <span className="text-gradient">Find Your Next Job</span>
          </>
        }
      >
        <FormTabs
          label="Hire talent or apply for a job"
          tabs={forms.map(({ type, hash, ...card }) => ({
            hash,
            label: card.label,
            content: (
              <FormCard {...card}>
                <EnquiryForm type={type} bare />
              </FormCard>
            ),
          }))}
        />
      </FormSection>

      <StickyCta label="Hire Talent / Apply" />
    </MorePage>
  );
}
