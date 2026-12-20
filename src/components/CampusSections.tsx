import { moreImages } from "@/lib/images";
import { industries } from "@/lib/site";
import {
  campusAbout,
  campusAudience,
  campusBanner,
  campusCta,
  campusProcess,
  campusServices,
  campusTagline,
  campusWhy,
} from "@/lib/campus";
import { EnquiryForm } from "./EnquiryForm";
import { Icon, icons } from "./Icon";
import { PageTabs } from "./PageTabs";
import { ApplyBand, AudienceCards, BenefitsBand, Panel, PhotoBanner, Pillars, SplitText, Steps, Title } from "./ProgramLayout";
import { StickyCta } from "./StickyCta";
import { industryIcons } from "./TalentSections";

// Campus Connect page, in the Scholarship Program layout (ProgramLayout.tsx). All wording comes from the client's
// "CAMPUS CONNECT" document (src/lib/campus.ts).

const serviceIcons = [icons.calendar, icons.briefcase, icons.building, icons.users, icons.chat];
const audienceIcons = [icons.cap, icons.book, icons.users, icons.award, icons.rocket];
const img = moreImages["campus-connect"];
const cta = { href: "#enquiry", label: campusBanner.cta };

export function CampusPage() {
  return (
    <>
      <PhotoBanner
        eyebrow="Campus Connect"
        title={campusBanner.title}
        motto={campusBanner.text}
        text={campusAbout[0]}
        image={img.banner}
        cta={cta}
      />

      <PageTabs
        label="Campus Connect"
        action={cta}
        tabs={[
          {
            id: "overview",
            label: "Overview",
            panel: (
              <Panel>
                <Title>{campusTagline}</Title>
                <div className="mt-8">
                  <SplitText highlight={campusAbout[2]} image={img.overview}>
                    <p className="text-lg leading-8">{campusAbout[1]}</p>
                  </SplitText>
                </div>
              </Panel>
            ),
          },
          {
            id: "services",
            label: "Placement Services",
            panel: (
              <Panel>
                <Title>Our Campus Placement Services</Title>
                <div className="mt-8">
                  <Pillars items={campusServices} iconPaths={serviceIcons} cols="lg:grid-cols-3" />
                </div>
              </Panel>
            ),
          },
          {
            id: "industries",
            label: "Industries We Serve",
            panel: (
              <Panel>
                <Title>Industries We Serve</Title>
                <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
                  {industries.map((name) => (
                    <li
                      key={name}
                      className="flex flex-col items-center gap-3 rounded-2xl border border-primary-200 bg-white p-4 text-center shadow-sm"
                    >
                      <span className="grid size-12 place-items-center rounded-full bg-primary-50 text-primary-600">
                        <Icon path={industryIcons[name]} className="size-6" />
                      </span>
                      <span className="text-sm font-semibold text-secondary">{name}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            ),
          },
          {
            id: "process",
            label: "Drive Process",
            panel: (
              <Panel>
                <Title>Our Campus Drive Process</Title>
                <div className="mt-8">
                  <Steps items={campusProcess} />
                </div>
              </Panel>
            ),
          },
        ]}
      />

      <BenefitsBand
        eyebrow="Why Choose MySkillsVersity?"
        title={campusTagline}
        items={campusWhy.map((title) => ({ title }))}
        image={img.benefits}
        badge={icons.briefcase}
      />

      <AudienceCards title="Who Can Participate?" items={campusAudience} iconPaths={audienceIcons} />

      <ApplyBand
        title={campusCta.title}
        text={campusCta.text}
        chips={campusWhy.slice(0, 3)}
        extra={
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="/talent-hiring-solutions#hire"
              className="rounded-xl bg-white px-5 py-3 font-semibold text-primary-700 transition hover:bg-primary-50"
            >
              Partner With Us
            </a>
            <a
              href="/talent-hiring-solutions#apply"
              className="rounded-xl px-5 py-3 font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10"
            >
              Explore Job Opportunities
            </a>
          </div>
        }
        form={<EnquiryForm type="campus" />}
      />

      <StickyCta label={campusBanner.cta} />
    </>
  );
}
