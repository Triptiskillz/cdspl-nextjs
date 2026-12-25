import { refundContact, refundSections, termsIntro, termsSections, type LegalSection } from "./legal";

// Content for the "More" menu pages and the footer legal pages.
// Talent Hiring, Campus Connect, Channel Partner, Scholarship and CSR use the client's documents (Dec 2026);
// other copy from cbsplindia.com.

export type InfoPage = {
  path: string;
  label: string; // menu label
  eyebrow: string;
  title: string;
  intro: string;
  features: { title: string; text: string }[];
  formTitle: string;
  formText: string;
  formType: "general" | "employer";
};

export const morePages = {
  "talent-hiring-solutions": {
    path: "/talent-hiring-solutions",
    label: "Talent Hiring Solutions",
    eyebrow: "For Employers",
    // Hero copy from "talent hiring solutions.docx"; the full service text lives in src/lib/talent.ts.
    title: "Building Stronger Teams. Empowering Businesses. Connecting Talent with Opportunities.",
    intro:
      "At MySkillsversity, we understand that the right talent is the foundation of every successful organization. Our Talent Hiring Solutions are designed to help businesses identify, attract, recruit, and manage skilled professionals across diverse industries and business functions.",
    features: [
      { title: "Permanent Recruitment", text: "Finding the right talent for long-term success." },
      { title: "BFSI Recruitment", text: "Specialised hiring for banking, financial services and insurance." },
      { title: "Contract Staffing", text: "Flexible workforce solutions for dynamic business needs." },
      { title: "Campus Hiring", text: "Connecting emerging talent with career opportunities." },
      { title: "Payroll Services", text: "Simplifying payroll management and employee administration." },
      { title: "Gig Partners", text: "Building a flexible and on-demand workforce ecosystem." },
    ],
    formTitle: "Post a hiring requirement",
    formText: "Our corporate relations team will contact you within one working day.",
    formType: "employer",
  },
  "campus-connect": {
    // Copy from "CAMPUS CONNECT.docx" (Dec 2026); the full page content lives in src/lib/campus.ts.
    path: "/campus-connect",
    label: "Campus Connect",
    eyebrow: "For Freshers, Colleges & Employers",
    title: "Your Career Starts Here – Connect with 250+ Industry Partners Through MySkillsversity Campus Drives.",
    intro:
      "At MySkillsversity, we believe every fresher deserves the right opportunity to begin their professional journey. Our Campus Connect initiative bridges the gap between fresh graduates and the corporate world through organized campus placement drives and recruitment programs.",
    features: [
      { title: "Campus Recruitment Drives", text: "Dedicated hiring drives with our 250+ industry partners." },
      { title: "Fresher Job Placement", text: "Entry-level job opportunities across multiple industries." },
      { title: "Industry Partnerships", text: "A network of 250+ industry partners across sectors." },
      { title: "Candidate Mobilization", text: "Reaching fresh graduates through colleges and institutions." },
      { title: "Interview & Selection Coordination", text: "Smooth interviews and selection for candidates and employers." },
    ],
    formTitle: "Register for Campus Drive",
    formText: "Freshers: register for upcoming drives. Companies & colleges: partner with us.",
    formType: "employer",
  },
  "channel-partner": {
    path: "/channel-partner",
    label: "Channel Partner",
    // From "Channel Partner with MySkillsversity.docx"; the full page text lives in src/lib/partner.ts.
    eyebrow: "Channel Partner",
    title: "Why Become a Channel Partner with MySkillsversity?",
    intro:
      "Join the MySkillsversity Channel Partner Network and earn by promoting our WILP (Work Integrated Learning Program). Grow your income while helping students explore higher education and career development opportunities.",
    features: [
      {
        title: "Earn on Every Admission",
        text: "Get attractive payouts for every successful student admission generated through your referral.",
      },
      { title: "Zero Investment", text: "Start your partnership without any initial investment or financial commitment." },
      {
        title: "Training & Support",
        text: "Get complete program training, counselling guidance, and dedicated team support to help you generate admissions.",
      },
      {
        title: "Timely Payout System",
        text: "Receive your eligible partner payouts through a transparent and timely payment process as per agreed terms.",
      },
    ],
    formTitle: "Become a Channel Partner Today!",
    formText: "Connect with us and grow together!",
    formType: "general",
  },
  "scholarship-program": {
    path: "/scholarship-program",
    label: "Scholarship Program",
    // From "scholarship.docx"; the full page text lives in src/lib/scholarship.ts.
    eyebrow: "MySkillsversity – Scholarship Program",
    title: "Empowering Dreams Through Education",
    intro:
      "At MySkillsversity, we believe that financial limitations should never become a barrier to quality education and career growth. Our Scholarship Program is designed to support deserving, ambitious, and career-oriented students who wish to pursue higher education while gaining practical industry experience.",
    features: [
      { title: "Online Education", text: "Continue your MBA or MSW studies." },
      { title: "Work From Home", text: "Work remotely alongside your studies." },
      { title: "Industry Experience", text: "Gain practical professional exposure." },
      { title: "Monthly Stipend", text: "Earn through eligible work opportunities." },
    ],
    formTitle: "Apply Now – Start Your Journey Today!",
    formText:
      "Fill out the scholarship application form with your personal details, educational background, and preferred course.",
    formType: "general",
  },
  "csr-activities": {
    path: "/csr-activities",
    label: "CSR Activities",
    // From "CSR Activities.docx"; the full page text lives in src/lib/csr.ts.
    eyebrow: "CSR Activities",
    title: "Empowering Communities Through Education, Skills & Employment",
    intro:
      "At MySkillsversity, we believe that education, skill development, and employment opportunities are the key drivers of social and economic transformation.",
    features: [
      { title: "Education", text: "Making Education Accessible to All" },
      { title: "Skilling", text: "Building Skills for a Better Future" },
      { title: "Employability", text: "Creating Pathways to Employment" },
    ],
    formTitle: "Get in Touch",
    formText: "",
    formType: "general",
  },
} satisfies Record<string, InfoPage>;

export type LegalPage = {
  path: string;
  label: string;
  title: string;
  updated: string;
  /** Label before the date; "Last updated" unless the document gives an effective date. */
  dateLabel?: string;
  /** Opening text above section 1. */
  intro?: string[];
  sections: LegalSection[];
  /** First line of the closing contact card. */
  contact?: string;
};

// Which document goes on which page is the client's choice (Dec 2026), by file name — see the note in legal.ts.
export const legalPages = {
  "privacy-policy": {
    path: "/privacy-policy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    updated: "2026-12-25",
    intro: termsIntro,
    sections: termsSections,
  },
  "refund-policy": {
    path: "/refund-policy",
    label: "Refund Policy",
    title: "Refund & Cancellation Policy",
    updated: "2026-12-25",
    dateLabel: "Effective date",
    sections: refundSections,
    contact: refundContact,
  },
  "terms-and-conditions": {
    path: "/terms-and-conditions",
    label: "Terms & Conditions",
    title: "Terms & Conditions",
    updated: "2026-12-25",
    dateLabel: "Effective date",
    sections: refundSections,
    contact: refundContact,
  },
} satisfies Record<string, LegalPage>;
