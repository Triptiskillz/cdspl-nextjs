import { icons } from "./Icon";
import { EnquiryForm } from "./EnquiryForm";
import { StickyCta } from "./StickyCta";
import {
  ApplyBand,
  AudienceCards,
  BenefitsBand,
  Panel,
  PhotoBanner,
  PhotoCards,
  Pillars,
  SplitText,
  Steps,
  Title,
} from "./ProgramLayout";
import { moreImages } from "@/lib/images";
import {
  scholarshipAbout,
  scholarshipApply,
  scholarshipBenefits,
  scholarshipBenefitsSub,
  scholarshipBenefitsTitle,
  scholarshipCourses,
  scholarshipEligibility,
  scholarshipHero,
  scholarshipMission,
  scholarshipMotto,
  scholarshipProcess,
  scholarshipProcessSub,
  scholarshipProcessTitle,
  scholarshipPrograms,
  scholarshipProgramsTitle,
  scholarshipStudyWork,
} from "@/lib/scholarship";

// Scholarship Program page — the template for the "More" pages (see ProgramLayout.tsx): photo banner, then every
// section in full down the page (same order as the document), ending in a red apply band.
// Every line of text comes from "scholarship.docx" (src/lib/scholarship.ts).

const pillarIcons = [icons.book, icons.monitor, icons.briefcase, icons.trend];
const eligibilityIcons = [
  icons.cap,
  icons.file,
  icons.heart,
  icons.users,
  icons.monitor,
  icons.briefcase,
  icons.check,
  icons.award,
];
const img = moreImages["scholarship-program"];
const programImages = [img.mba, img.msw];

export function ScholarshipPage() {
  const s = scholarshipStudyWork;
  return (
    <>
      <PhotoBanner
        eyebrow={scholarshipHero.eyebrow}
        title={scholarshipHero.title}
        motto={scholarshipMotto.join(" ")}
        text={scholarshipAbout[0]}
        image={img.banner}
        cta={{ href: "#enquiry", label: "Apply Now" }}
      />

      <Panel id="overview">
        <Title>{scholarshipHero.title}</Title>
        <p className="mt-4 max-w-5xl text-lg leading-8 text-slate-700">{scholarshipAbout[1]}</p>
        <div className="mt-12">
          <SplitText heading={scholarshipAbout[2]} highlight={scholarshipMission} image={img.overview}>
            <p>{scholarshipAbout[3]}</p>
          </SplitText>
        </div>
      </Panel>

      <Panel id="programs" tint>
        <Title>{scholarshipProgramsTitle}</Title>
        <div className="mt-8">
          <PhotoCards items={scholarshipPrograms.map((p, i) => ({ ...p, image: programImages[i] }))} />
        </div>
      </Panel>

      <BenefitsBand
        eyebrow={scholarshipBenefitsTitle}
        title={scholarshipBenefitsSub}
        items={scholarshipBenefits}
        image={img.benefits}
      />

      <Panel id="study-work">
        <Title>{s.title}</Title>
        <p className="mt-3 text-lg font-semibold text-secondary">{s.sub}</p>
        <p className="mt-2 leading-7 text-slate-700">{s.text}</p>
        <div className="mt-8">
          <Pillars items={s.pillars} iconPaths={pillarIcons} />
        </div>
        <div className="mt-12">
          <SplitText heading={s.howTitle} image={img.studyWork}>
            <ol className="space-y-4">
              {s.how.map((t, i) => (
                <li key={t} className="flex items-start gap-4">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-600 text-sm font-bold text-white">
                    {i + 1}
                  </span>
                  <span className="pt-1">{t}</span>
                </li>
              ))}
            </ol>
          </SplitText>
        </div>
      </Panel>

      <Panel id="process" tint>
        <Title>{scholarshipProcessTitle}</Title>
        <p className="mt-3 text-lg font-semibold text-secondary">{scholarshipProcessSub}</p>
        <div className="mt-8">
          <Steps items={scholarshipProcess} />
        </div>
      </Panel>

      <AudienceCards
        title={scholarshipEligibility.sub}
        text={scholarshipEligibility.text}
        items={scholarshipEligibility.points}
        iconPaths={eligibilityIcons}
      />

      <ApplyBand
        title={scholarshipApply}
        text={scholarshipProcess[0].text}
        chips={scholarshipMotto}
        form={<EnquiryForm type="general" programmes={scholarshipCourses} />}
      />

      <StickyCta label="Apply Now" />
    </>
  );
}
