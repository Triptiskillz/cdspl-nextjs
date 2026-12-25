import { categoryImages, moreImages } from "@/lib/images";
import { categoryPath, getCategories, isAdmissionsOpen, wilp } from "@/lib/content";
import {
  partnerBenefits,
  partnerBenefitsTitle,
  partnerCta,
  partnerHero,
  partnerSteps,
  partnerStepsTitle,
  partnerTypes,
  partnerWhoText,
  partnerWhoTitle,
} from "@/lib/partner";
import { EnquiryForm } from "./EnquiryForm";
import { icons } from "./Icon";
import { BenefitsBand, FormCard, FormSection, IconAudience, MorePage, Panel, PhotoBanner, PhotoCards, SplitText, Steps, Title } from "./ProgramLayout";
import { StickyCta } from "./StickyCta";

// Channel Partner page, in the Scholarship Program layout (ProgramLayout.tsx). Wording from
// "Channel Partner with MySkillsversity.docx" (src/lib/partner.ts); the programmes section lists the WILP catalogue.

const img = moreImages["channel-partner"];
// The 3D icons are named after the partner type: "Digital Marketers" → digital-marketers.svg.
const partnerIcon = (type: string) => `/partners/3d/${type.toLowerCase().replace(/[^a-z]+/g, "-")}.svg`;
const cta = { href: "#enquiry", label: "Become a Partner" };

export function PartnerPage() {
  return (
    <MorePage>
      <PhotoBanner
        eyebrow="Channel Partner"
        title={partnerHero.title}
        motto={partnerCta.closing}
        text={partnerHero.text}
        image={img.banner}
        cta={cta}
      />

      <Panel id="overview">
        <SplitText highlight={partnerCta.closing} image={img.overview}>
          <Title>{partnerHero.title}</Title>
          <p className="text-lg leading-8">{partnerHero.text}</p>
          <p>{partnerCta.text}</p>
        </SplitText>
      </Panel>

      <BenefitsBand
        eyebrow={partnerBenefitsTitle}
        title="Why Become a Channel Partner?"
        items={partnerBenefits}
        image={img.benefits}
        badge={icons.trend}
      />

      <Panel id="how">
        <Title>{partnerStepsTitle}</Title>
        <div className="mt-8">
          <Steps items={partnerSteps} images={img.steps} />
        </div>
      </Panel>

      <Panel id="programs" tint>
        <Title>{wilp.label}</Title>
        <p className="mt-3 max-w-4xl leading-7 text-slate-700">{wilp.intro}</p>
        <div className="mt-8">
          <PhotoCards
            cols="sm:grid-cols-2 lg:grid-cols-3"
            items={getCategories({ includeClosed: true }).map((c) => ({
              short: c.title,
              name: isAdmissionsOpen(c) ? undefined : "Admissions closed",
              text: c.description,
              image: categoryImages[c.slug],
              href: categoryPath(c),
            }))}
          />
        </div>
      </Panel>

      <IconAudience
        eyebrow="Our Partners"
        title={partnerWhoTitle}
        text={partnerWhoText}
        items={partnerTypes.map((label) => ({ label, icon: partnerIcon(label) }))}
      />

      <FormSection eyebrow="Get Started" title={partnerCta.title}>
        <FormCard
          audience="For Channel Partners"
          label={cta.label}
          text={partnerCta.text}
          points={partnerBenefits.map((b) => b.title)}
          image={img.form}
          focus="object-[35%_0%]"
        >
          <EnquiryForm type="partner" bare />
        </FormCard>
      </FormSection>

      <StickyCta label={cta.label} />
    </MorePage>
  );
}
