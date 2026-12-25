import Image from "next/image";
import { moreImages } from "@/lib/images";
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
import { IndustriesServed, OurClients } from "./IndustriesAndClients";
import { BenefitsBand, FormCard, FormSection, MorePage, Panel, PhotoBanner, Pillars, SplitText, Steps, Title } from "./ProgramLayout";
import { idx } from "./SectionHeading";
import { StickyCta } from "./StickyCta";

// Campus Connect page, in the Scholarship Program layout (ProgramLayout.tsx). All wording comes from the client's
// "CAMPUS CONNECT" document (src/lib/campus.ts).

const serviceIcons = [icons.calendar, icons.briefcase, icons.building, icons.users, icons.chat];
const audienceIcons = [icons.cap, icons.book, icons.users, icons.award, icons.rocket];
// object-position for each audience photo, to keep faces in view in the tall cards.
const audienceFocus = ["object-top", "object-[50%_30%]", "object-top", "object-[80%_20%]", "object-[50%_20%]"];
const img = moreImages["campus-connect"];
const cta = { href: "#enquiry", label: campusBanner.cta };

export function CampusPage() {
  return (
    <MorePage>
      <PhotoBanner
        eyebrow="Campus Connect"
        title={campusBanner.title}
        motto={campusBanner.text}
        text={campusAbout[0]}
        image={img.banner}
        cta={cta}
      />

      <Panel id="overview">
        <SplitText highlight={campusAbout[2]} image={img.overview}>
          <Title>{campusTagline}</Title>
          <p className="text-lg leading-8">{campusAbout[1]}</p>
        </SplitText>
      </Panel>

      <Panel id="services" tint>
        <Title>Our Campus Placement Services</Title>
        <div className="mt-8">
          <Pillars items={campusServices} iconPaths={serviceIcons} cols="lg:grid-cols-3" />
        </div>
      </Panel>

      <IndustriesServed cta={{ href: "#enquiry", label: "Register for Campus Drive" }} />
      <OurClients />

      <Panel id="participate" tint>
        <Title className="text-center">Who Can Participate?</Title>
        {/* Five cards in one row; on phones the last one spans both columns. */}
        <ul className="stagger mt-8 grid grid-cols-2 gap-4 lg:grid-cols-5">
          {campusAudience.map((label, i) => (
            <li
              key={label}
              style={idx(i)}
              className="group relative isolate flex min-h-64 flex-col justify-end overflow-hidden rounded-3xl p-5 text-white shadow-lg shadow-primary-900/15 transition duration-300 last:col-span-2 hover:-translate-y-1 hover:shadow-xl lg:min-h-80 lg:last:col-span-1"
            >
              <Image
                src={img.audience[i].src}
                alt={img.audience[i].alt}
                fill
                sizes="(min-width: 1024px) 15rem, 50vw"
                className={`-z-20 object-cover transition duration-700 group-hover:scale-105 ${audienceFocus[i]}`}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-gradient-to-t from-primary-950 via-primary-900/70 via-25% to-transparent to-55%"
              />
              <span className="absolute top-4 left-4 grid size-11 place-items-center rounded-xl bg-white text-primary-600 shadow-lg">
                <Icon path={audienceIcons[i]} className="size-6" />
              </span>
              <h3 className="text-lg leading-snug font-bold lg:min-h-[2lh]">{label}</h3>
            </li>
          ))}
        </ul>
      </Panel>

      <BenefitsBand
        eyebrow="Why Choose MySkillsVersity?"
        title={campusTagline}
        items={campusWhy.map((title) => ({ title }))}
        image={img.benefits}
        badge={icons.briefcase}
      />

      <Panel id="process">
        <Title>Our Campus Drive Process</Title>
        <div className="mt-8">
          <Steps items={campusProcess} images={img.steps} />
        </div>
      </Panel>

      <FormSection eyebrow="Get Started" title={campusCta.title}>
        <FormCard
          audience="For Students & Freshers"
          label={campusBanner.cta}
          text={campusCta.text}
          points={campusWhy.slice(0, 3)}
          image={img.form}
          focus="object-[35%_0%]"
          extra={
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/talent-hiring-solutions#hire"
                className="rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-primary-700 transition hover:bg-primary-50"
              >
                Partner With Us
              </a>
              <a
                href="/talent-hiring-solutions#apply"
                className="rounded-xl px-4 py-2.5 text-sm font-semibold text-white ring-1 ring-white/40 transition hover:bg-white/10"
              >
                Explore Job Opportunities
              </a>
            </div>
          }
        >
          <EnquiryForm type="campus" bare />
        </FormCard>
      </FormSection>

      <StickyCta label={campusBanner.cta} />
    </MorePage>
  );
}
