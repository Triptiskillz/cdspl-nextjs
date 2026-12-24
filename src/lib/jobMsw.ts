// "Job + Degree Program" copy for the MSW course page, from "MSW wilp.docx" (Dec 2026).
// Layout: components/JobMswSections.tsx.
import type { Step } from "./jobDegree";

export const mswDoc = {
  heroTitle: ["Master of Social Work (MSW) —", "Earn While You Learn"],
  heroIntro: "Pursue your MSW degree along with a job – without leaving your home location!",
  motto: ["Earn While You Learn", "Work + Study + Earn a Degree"],
  intro: [
    "MySkillsversity presents an excellent opportunity for graduates to pursue a Master of Social Work (MSW) through the Job + Degree Program under the Work Integrated Learning Program (WILP).",
    "This program is designed for candidates who want to pursue higher education while gaining practical industry experience and earning a monthly salary.",
    "Through our university partnerships and industry associations, candidates can get employment opportunities in or near their preferred home locations and continue their MSW education through distance learning.",
    "Candidates can earn a monthly salary from their employment and utilize their earnings to manage their educational expenses, making higher education more accessible and affordable.",
  ],
  callout: "Learn while working. Earn while studying. Build your professional career.",
  overview: [
    ["Program Name", "Master of Social Work (MSW)"],
    ["Program Category", "Job + Degree (WILP)"],
    ["Course Level", "Postgraduate"],
    ["Duration", "2 Years (4 Semesters)"],
    ["Mode of Education", "Distance Learning"],
    ["Study Mode", "Online Academic Learning"],
    ["Eligibility", "Bachelor's Degree in Any Discipline"],
    ["Age Limit", "No Upper Age Bar"],
    ["Average Salary Package", "₹3 LPA – ₹5 LPA"],
  ] as [string, string][],
  /** Shown in the sidebar card. */
  earnings: "₹3 – ₹5 LPA (average)",
  stepsIntro:
    "Our MSW WILP Program follows an integrated learning and employment model that enables candidates to work and study simultaneously.",
  steps: [
    {
      title: "Registration & Admission",
      text: "Candidates register for the MSW program and complete the admission process as per the eligibility and admission guidelines of the respective university.",
    },
    {
      title: "Employment Opportunities at Home Location",
      text: "After the selection process, candidates get opportunities to work with our associated industry and staffing partners. Our objective is to provide employment opportunities in candidates' preferred home locations, subject to availability.",
    },
    {
      title: "Monthly Salary from Day One",
      text: "Selected candidates start working with the associated industry and receive a monthly salary as per the applicable employment terms and conditions.",
    },
    {
      title: "Online / Distance Learning",
      text: "Along with their job, candidates continue their MSW studies through distance learning, allowing them to balance their academic and professional responsibilities.",
    },
    {
      title: "Manage Course Fees Through Salary",
      text: "Candidates can utilize their monthly salary to pay their course fees as per the applicable fee payment schedule and arrangements.",
    },
    {
      title: "Complete Your MSW Degree",
      text: "After successfully completing the prescribed academic curriculum, examinations and university requirements, candidates receive their MSW degree from the respective university.",
    },
  ] as Step[],
  homeLocation: {
    text: [
      "One of the major advantages of the MySkillsversity Job + Degree Program is the opportunity to work in or near your preferred home location.",
      "Candidates do not necessarily need to relocate to another city for employment. Through our industry and staffing partnerships, we aim to connect candidates with suitable employment opportunities in their respective locations.",
    ],
    benefits: [
      "Employment opportunities in preferred home locations.",
      "Opportunity to earn a monthly salary.",
      "Continue higher education alongside employment.",
      "Gain practical industry experience.",
      "Reduce relocation and accommodation expenses where local opportunities are available.",
    ],
    note: "Final job location depends on industry requirements, vacancy availability and candidate selection.",
  },
  universities: [
    "MySkillsversity is associated with UGC-recognised university partners to facilitate postgraduate education opportunities.",
    "Through these academic partnerships, eligible candidates can pursue their Master of Social Work (MSW) degree through the applicable distance learning mode.",
    "The respective university manages the academic curriculum, admission, examinations, evaluation and degree certification in accordance with applicable regulations.",
  ],
  careers: {
    sectorsIntro:
      "Candidates can explore employment opportunities across various industries and organisations associated with social development, community welfare and public services.",
    sectors: [
      "NGOs and Non-Governmental Organisations",
      "Corporate Social Responsibility (CSR)",
      "Social Welfare Organisations",
      "Healthcare and Hospitals",
      "Education and Skill Development",
      "Rural Development Projects",
      "Community Development Organisations",
      "Women and Child Development",
      "Rehabilitation Centres",
      "Social Research Organisations",
      "Public Welfare Projects",
      "Community Support Organisations",
    ],
    rolesIntro:
      "After joining the program, candidates may get opportunities in relevant entry-level and other suitable professional roles, depending on their qualifications and employer requirements.",
    roles: [
      "Social Work Executive",
      "Community Development Executive",
      "NGO Program Coordinator",
      "CSR Executive",
      "Project Assistant",
      "Field Work Coordinator",
      "Social Welfare Executive",
      "Community Mobilizer",
      "Program Associate",
      "Rehabilitation Support Executive",
      "Social Development Executive",
    ],
  },
  salary: {
    intro:
      "The Job + Degree Program is designed to help candidates become financially independent while pursuing their higher education.",
    label: "Average Salary Package",
    amount: "₹3 LPA – ₹5 LPA",
    text: "Selected candidates receive a monthly salary according to their employment role, location, experience and employer's salary structure.",
    advantages: [
      "Monthly salary through employment.",
      "Opportunity to manage education fees through personal earnings.",
      "Continue higher education without depending entirely on family financial support.",
      "Gain work experience while pursuing a postgraduate qualification.",
    ],
    note: "The mentioned average salary package is indicative and not a guaranteed salary. Actual compensation depends on the employer, role, location, candidate profile and selection.",
  },
  eligibility: {
    intro: "Candidates interested in the MSW WILP Program should meet the following basic eligibility requirements:",
    points: [
      "Educational Qualification: Bachelor's Degree in any discipline.",
      "Course Level: Postgraduate.",
      "Admission Process: Merit Based.",
      "Age Limit: No Upper Age Bar.",
    ],
    note: "Final eligibility and admission are subject to the respective university's rules and regulations.",
  },
  why: {
    text: [
      "MySkillsversity focuses on connecting education with employment through its Job + Degree initiative.",
      "Our objective is to help candidates achieve academic qualifications, professional experience and financial independence together.",
    ],
    points: [
      "University Partnership for Higher Education",
      "Employment Opportunities Through Industry Partners",
      "Job Opportunities in Preferred Home Locations",
      "Monthly Salary Through Employment",
      "Distance Learning Facility",
      "Practical Industry Exposure",
      "Opportunity to Manage Education Fees Through Salary",
      "Career Development and Professional Growth",
    ],
  },
  closing: {
    title: "Job + Degree Program",
    question: "Ready to start your professional journey?",
    text: "Start your professional journey with MySkillsversity. Talk to our counsellors about MSW admission, job opportunities near you and fees.",
  },
};

export const getMswDoc = (category: string, course: string) =>
  category === "msw" && course === "master-of-social-work" ? mswDoc : undefined;
