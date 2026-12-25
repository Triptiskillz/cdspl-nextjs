import { categoryImages, moreImages } from "@/lib/images";
import { categoryPath, getCategories, wilp } from "@/lib/content";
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
import { ApplyBand, AudienceCards, BenefitsBand, Panel, PhotoBanner, PhotoCards, SplitText, Steps, Title } from "./ProgramLayout";
import { StickyCta } from "./StickyCta";

// Channel Partner page, in the Scholarship Program layout (ProgramLayout.tsx). Wording from
// "Channel Partner with MySkillsversity.docx" (src/lib/partner.ts); the programmes section lists the WILP catalogue.

const typeIcons = [
  icons.chat,
  icons.users,
  icons.cap,
  icons.building,
  icons.briefcase,
  icons.monitor,
  icons.layers,
  icons.rocket,
];
const img = moreImages["channel-partner"];
const cta = { href: "#enquiry", label: "Become a Partner" };

export function PartnerPage() {
  return (
    <>
      <PhotoBanner
        eyebrow="Channel Partner"
        title={partnerHero.title}
        motto={partnerCta.closing}
        text={partnerHero.text}
        image={img.banner}
        cta={cta}
      />

      <Panel id="overview">
        <Title>{partnerHero.title}</Title>
        <div className="mt-8">
          <SplitText highlight={partnerCta.closing} image={img.overview}>
            <p className="text-lg leading-8">{partnerHero.text}</p>
            <p>{partnerCta.text}</p>
          </SplitText>
        </div>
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
          <Steps items={partnerSteps} />
        </div>
      </Panel>

      <Panel id="programs" tint>
        <Title>{wilp.label}</Title>
        <p className="mt-3 max-w-4xl leading-7 text-slate-700">{wilp.intro}</p>
        <div className="mt-8">
          <PhotoCards
            cols="sm:grid-cols-2 lg:grid-cols-3"
            items={getCategories().map((c) => ({
              short: c.title,
              text: c.description,
              image: categoryImages[c.slug],
              href: categoryPath(c),
            }))}
          />
        </div>
      </Panel>

      <AudienceCards title={partnerWhoTitle} text={partnerWhoText} items={partnerTypes} iconPaths={typeIcons} />

      <ApplyBand
        title={partnerCta.title}
        text={partnerCta.text}
        chips={partnerBenefits.map((b) => b.title)}
        form={<EnquiryForm type="partner" />}
      />

      <StickyCta label={cta.label} />
    </>
  );
}
