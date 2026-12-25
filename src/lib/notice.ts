// Statutory & regulatory notice shown in a pop-up when someone opens the website (src/components/NoticeModal.tsx).
// Wording supplied by the client (Dec 2026), adapted to refer to the website brand only (no company name).
// LEGAL TEXT: have it confirmed by the company's legal / compliance team before launch, and edit it here only.
import { siteConfig } from "./site";

const short = siteConfig.name;

export const notice = {
  eyebrow: "Statutory & Regulatory Notice",
  title: "Important Disclosure",
  badge: "UGC & NCAHP Notice",
  intro: "Please review the following statutory disclosure applicable to university degree programmes:",
  // `title` is a short summary shown in bold above each point; `text` is the full statutory wording.
  points: [
    {
      title: "Not a university or degree-granting body",
      icon: "building",
      text: `${short} is NOT a university, college, higher education institution, or degree-granting body within the meaning of the UGC Act, 1956.`,
    },
    {
      title: "Not an Allied & Healthcare Institution",
      icon: "heart",
      text: `${short} is NOT an Allied and Healthcare Institution within the meaning of the NCAHP Act, 2021.`,
    },
    {
      title: "Does not award degrees",
      icon: "cap",
      text: `${short} does not award any degree or higher education qualification, and offers no degree-granting programme of its own.`,
    },
    {
      title: "No study or franchise centres",
      icon: "pin",
      text: `${short} does not operate any off-campus centre, study centre, extension centre, or franchisee campus of any university.`,
    },
    {
      title: "Industry partner to universities",
      icon: "users",
      text: `Where a university or a programme is listed on this website, ${short} acts as the industry partner appointed by that university. These services are rendered directly to the university; the academic relationship — admission, curriculum, examinations, and award of the credential — is solely between the university and the student.`,
    },
  ],
  acts: ["UGC Act, 1956", "NCAHP Act, 2021"],
  footnote: "By continuing, you acknowledge that you have read this disclosure.",
  button: "I Understand & Proceed",
};
