// "Job + Degree Program" copy for WILP pages, from mba-marketing.docx and mba-hr.docx (Dec 2026).
// `jobDegree` is the programme-wide part (how it works, salary-based fees, university partners),
// worded for any degree so category pages can share it; `degree` is filled in per page ("MBA").
// `categoryDocs` and `courseDocs` hold page-specific copy, keyed by category slug and "category/course".

export type Step = { title: string; text: string };

export const jobDegree = {
  eyebrow: "Job + Degree Program",
  motto: "Learn. Work. Earn. Grow.",
  steps: (degree: string): Step[] => [
    {
      title: "Registration & Career Counselling",
      text: `Register with MySkillsVersity and get guidance on the ${degree}, eligibility, university options, job opportunities and programme structure.`,
    },
    {
      title: "University Admission",
      text: `Eligible candidates apply for ${degree} admission through our associated partner universities, subject to each university's admission requirements.`,
    },
    {
      title: "Job Opportunity",
      text: "Work with associated organisations in suitable roles based on your qualifications, skills and the selection process.",
    },
    {
      title: "Study Alongside Employment",
      text: `Continue your ${degree} studies while working. The learning structure helps you manage academic and professional responsibilities together.`,
    },
    {
      title: "Salary-Based Education Fee Deduction",
      text: "The applicable education fee is managed through a structured monthly salary deduction, so you may not need to pay the entire course fee upfront from personal savings. The deduction amount, duration and other financial terms are communicated and agreed upon before enrolment.",
    },
    {
      title: `Complete Your ${degree} & Build Your Career`,
      text: `Work towards completing your ${degree} while gaining practical industry experience that strengthens your professional profile and career prospects.`,
    },
  ],
  fees: {
    title: "Affordable higher education through salary-based fee deduction",
    intro: (degree: string) =>
      `At MySkillsVersity, we aim to make higher education more accessible for aspiring professionals. Our Job + Degree Program offers a structured salary-based fee repayment model, so you can manage your ${degree} education expenses while earning a monthly salary.`,
    benefits: (degree: string) => [
      "No requirement to arrange the entire course fee upfront, subject to program terms.",
      "Convenient monthly salary-based fee deductions.",
      `Opportunity to earn while pursuing your ${degree}.`,
      "Better financial planning during the course.",
      "Gain education and professional experience together.",
    ],
    note: "Fee amounts, monthly deductions, repayment duration and applicable conditions will be shared with candidates before admission.",
  },
  partners: {
    title: "Our university partnerships",
    text: (degree: string) => [
      "MySkillsVersity collaborates with partner universities to facilitate higher education opportunities for aspiring professionals.",
      `Through these partnerships, candidates can explore ${degree} programmes that support their academic and career goals.`,
      `The ${degree} degree is awarded by the respective partner university, subject to its admission, academic, examination and completion requirements.`,
    ],
  },
};

/** Extra copy for a category page (/wilp-program/[category]). */
export type CategoryDoc = {
  /** Short degree name used in the shared copy, e.g. "MBA". */
  degree: string;
  /** Hero title: plain lead + highlighted tail. */
  heroTitle: [string, string];
  heroIntro: string;
  about: string[];
};

export const categoryDocs: Record<string, CategoryDoc> = {
  mba: {
    degree: "MBA",
    heroTitle: ["MBA —", "Earn While You Learn"],
    heroIntro:
      "Pursue your MBA with MySkillsVersity's Job + Degree Program: work in a professional environment, earn a monthly salary and study with our associated partner universities.",
    about: [
      "Our MBA programmes are designed for ambitious candidates who want to pursue higher education while gaining practical industry experience. Through the Work Integrated Learning Program (WILP), candidates work in a professional environment, earn a monthly salary and pursue their MBA simultaneously.",
      "The programme is offered through our associated partner universities, enabling candidates to combine academic learning with real-world business exposure.",
      "At MySkillsVersity, we believe that professional experience and higher education together create better career opportunities.",
    ],
  },
};

/** Extra copy for a course page (/wilp-program/[category]/[course]). */
export type CourseDoc = {
  degree: string;
  heroTitle: [string, string];
  heroIntro: string;
  intro: string[];
  overview: { title: string; paragraphs: string[] };
  highlights: string[];
  why: Step[];
  learning: { intro: string; areas: string[]; note: string };
  careers: { intro: string; industries: string[]; roles: string[]; progression: string };
  whoCanApply: { intro: string; points: string[]; note: string };
  closing: { title: string; question: string; text: string };
};

export const courseDocs: Record<string, CourseDoc> = {
  "mba/mba-in-marketing": {
    degree: "MBA",
    heroTitle: ["MBA in Marketing —", "Earn While You Learn"],
    heroIntro: "Build your career in the dynamic world of marketing with MySkillsVersity's Job + Degree Program.",
    intro: [
      "Our MBA in Marketing program is designed for ambitious candidates who want to pursue higher education while gaining practical industry experience. Through the Work Integrated Learning Program (WILP), candidates get the opportunity to work in a professional environment, earn a monthly salary, and pursue their MBA simultaneously.",
      "The program is offered through our associated partner universities, enabling candidates to combine academic learning with real-world business exposure.",
    ],
    overview: {
      title: "Turn your marketing passion into a successful career",
      paragraphs: [
        "Marketing plays a crucial role in business growth, brand development, customer engagement, and revenue generation.",
        "An MBA in Marketing helps candidates develop the knowledge and skills required to understand consumer behaviour, develop marketing strategies, promote products and services, manage brands, and drive business growth.",
        "Our MBA in Marketing program is designed for candidates who aspire to build careers in sales, marketing, business development, digital marketing, brand management, and related business functions. Candidates can pursue their MBA through our partner universities while gaining valuable professional experience through associated employment opportunities.",
      ],
    },
    highlights: [
      "MBA in Marketing",
      "Degree offered through our partner universities",
      "Work Integrated Learning Program (WILP) model",
      "Opportunity to work and study simultaneously",
      "Earn a monthly salary while pursuing your MBA",
      "Flexible learning approach for working professionals",
      "Practical exposure to corporate and business environments",
      "Salary-based education fee deduction facility, subject to applicable terms",
      "Opportunities to develop professional and managerial skills",
    ],
    why: [
      { title: "Learn While You Earn", text: "Pursue your MBA while working and earning a monthly salary." },
      { title: "Practical Industry Exposure", text: "Gain real-world experience in business development, sales, marketing, and customer engagement." },
      {
        title: "University-Based MBA Degree",
        text: "Pursue your MBA through our associated partner universities, subject to their admission and academic requirements.",
      },
      { title: "Financial Convenience", text: "Manage your education expenses through the applicable salary-based fee deduction arrangement." },
      {
        title: "Develop Business & Marketing Skills",
        text: "Learn about market research, brand positioning, digital marketing, consumer behaviour, and business strategy.",
      },
      { title: "Career Development", text: "Build a strong professional profile by combining academic qualifications with practical work experience." },
    ],
    learning: {
      intro: "The MBA in Marketing helps candidates understand important business and marketing concepts. Key learning areas may include:",
      areas: [
        "Marketing Management",
        "Digital Marketing",
        "Consumer Behaviour",
        "Sales & Distribution Management",
        "Brand Management",
        "Market Research & Analysis",
        "Advertising & Promotion Management",
        "Strategic Marketing",
        "Business Development",
        "Customer Relationship Management",
        "Product & Service Marketing",
        "International Marketing",
      ],
      note: "The actual subjects and curriculum will depend on the selected partner university.",
    },
    careers: {
      intro: "An MBA in Marketing can open opportunities across different industries. Candidates can explore career opportunities in the following roles:",
      industries: ["FMCG", "Banking & Financial Services", "IT", "E-commerce", "Retail", "Education", "Healthcare", "Manufacturing"],
      roles: [
        "Marketing Executive",
        "Sales Executive",
        "Business Development Executive",
        "Digital Marketing Executive",
        "Marketing Analyst",
        "Brand Executive",
        "Relationship Manager",
        "Corporate Sales Executive",
        "Market Research Analyst",
        "Customer Relationship Executive",
        "Product Marketing Executive",
        "Territory Sales Manager",
      ],
      progression:
        "With relevant industry experience and professional development, candidates can progress towards senior marketing, sales, and business management positions.",
    },
    whoCanApply: {
      intro: "The MBA in Marketing under the Job + Degree Program is suitable for candidates who:",
      points: [
        "Have completed graduation from a recognized university.",
        "Are interested in pursuing an MBA in Marketing.",
        "Want to gain practical corporate experience.",
        "Have an interest in sales, marketing, business development, or brand management.",
        "Want to earn a salary while continuing higher education.",
        "Are willing to balance academic studies with professional responsibilities.",
      ],
      note: "Final eligibility will be determined by the respective partner university.",
    },
    closing: {
      title: "Build your future with MySkillsVersity",
      question: "Why wait to complete your education before starting your professional journey?",
      text: "With MySkillsVersity's Job + Degree Program, you can work towards your MBA in Marketing while gaining valuable industry experience and earning a monthly salary. Develop your marketing skills, understand the business world, gain professional exposure, and take the next step towards a successful career.",
    },
  },
  // Copied from MBA in Marketing (mba-hr.docx). HR learning areas and roles are a draft: verify with the academic team.
  "mba/mba-in-human-resource": {
    degree: "MBA",
    heroTitle: ["MBA in Human Resource —", "Earn While You Learn"],
    heroIntro: "Build your career in the people-focused world of human resources with MySkillsVersity's Job + Degree Program.",
    intro: [
      "Our MBA in Human Resource program is designed for ambitious candidates who want to pursue higher education while gaining practical industry experience. Through the Work Integrated Learning Program (WILP), candidates get the opportunity to work in a professional environment, earn a monthly salary, and pursue their MBA simultaneously.",
      "The program is offered through our associated partner universities, enabling candidates to combine academic learning with real-world business exposure.",
    ],
    overview: {
      title: "Turn your people skills into a successful career",
      paragraphs: [
        "Human resources plays a crucial role in hiring the right talent, developing employees, building workplace culture, and supporting business growth.",
        "An MBA in Human Resource helps candidates develop the knowledge and skills required to understand organisational behaviour, recruit and develop talent, manage performance, handle employee relations, and align people strategy with business goals.",
        "Our MBA in Human Resource program is designed for candidates who aspire to build careers in recruitment, talent management, training and development, payroll, employee relations, and related HR functions. Candidates can pursue their MBA through our partner universities while gaining valuable professional experience through associated employment opportunities.",
      ],
    },
    highlights: [
      "MBA in Human Resource",
      "Degree offered through our partner universities",
      "Work Integrated Learning Program (WILP) model",
      "Opportunity to work and study simultaneously",
      "Earn a monthly salary while pursuing your MBA",
      "Flexible learning approach for working professionals",
      "Practical exposure to corporate and business environments",
      "Salary-based education fee deduction facility, subject to applicable terms",
      "Opportunities to develop professional and managerial skills",
    ],
    why: [
      { title: "Learn While You Earn", text: "Pursue your MBA while working and earning a monthly salary." },
      { title: "Practical Industry Exposure", text: "Gain real-world experience in recruitment, onboarding, HR operations, and employee engagement." },
      {
        title: "University-Based MBA Degree",
        text: "Pursue your MBA through our associated partner universities, subject to their admission and academic requirements.",
      },
      { title: "Financial Convenience", text: "Manage your education expenses through the applicable salary-based fee deduction arrangement." },
      {
        title: "Develop Business & HR Skills",
        text: "Learn about talent acquisition, performance management, labour laws, HR analytics, and people strategy.",
      },
      { title: "Career Development", text: "Build a strong professional profile by combining academic qualifications with practical work experience." },
    ],
    learning: {
      intro: "The MBA in Human Resource helps candidates understand important business and human resource concepts. Key learning areas may include:",
      areas: [
        "Human Resource Management",
        "HR Analytics & Digital HR",
        "Organisational Behaviour",
        "Recruitment & Talent Acquisition",
        "Employer Branding",
        "Workforce Planning",
        "Training & Development",
        "Strategic HR Management",
        "Performance Management",
        "Employee Relations & Engagement",
        "Compensation & Benefits",
        "Labour Laws & Compliance",
      ],
      note: "The actual subjects and curriculum will depend on the selected partner university.",
    },
    careers: {
      intro: "An MBA in Human Resource can open opportunities across different industries. Candidates can explore career opportunities in the following roles:",
      industries: ["FMCG", "Banking & Financial Services", "IT", "E-commerce", "Retail", "Education", "Healthcare", "Manufacturing"],
      roles: [
        "HR Executive",
        "Recruitment Executive",
        "Talent Acquisition Executive",
        "HR Operations Executive",
        "HR Analyst",
        "Training & Development Executive",
        "Employee Relations Executive",
        "Payroll Executive",
        "Compensation & Benefits Analyst",
        "Employee Engagement Executive",
        "HR Generalist",
        "Assistant HR Manager",
      ],
      progression:
        "With relevant industry experience and professional development, candidates can progress towards senior HR, talent management, and people leadership positions.",
    },
    whoCanApply: {
      intro: "The MBA in Human Resource under the Job + Degree Program is suitable for candidates who:",
      points: [
        "Have completed graduation from a recognized university.",
        "Are interested in pursuing an MBA in Human Resource.",
        "Want to gain practical corporate experience.",
        "Have an interest in recruitment, employee relations, training, or people management.",
        "Want to earn a salary while continuing higher education.",
        "Are willing to balance academic studies with professional responsibilities.",
      ],
      note: "Final eligibility will be determined by the respective partner university.",
    },
    closing: {
      title: "Build your future with MySkillsVersity",
      question: "Why wait to complete your education before starting your professional journey?",
      text: "With MySkillsVersity's Job + Degree Program, you can work towards your MBA in Human Resource while gaining valuable industry experience and earning a monthly salary. Develop your HR skills, understand the business world, gain professional exposure, and take the next step towards a successful career.",
    },
  },
};

export const getCategoryDoc = (category: string) => categoryDocs[category];
export const getCourseDoc = (category: string, course: string) => courseDocs[`${category}/${course}`];
