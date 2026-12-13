// Content for the "More" menu pages and the footer legal pages.
// Talent Hiring, Campus Connect and Learn & Earn use content from cbsplindia.com (Dec 2026).
// Channel Partner, Scholarship and CSR are SAMPLE text — replace with approved content before launch.

export type InfoPage = {
  path: string;
  label: string; // menu label
  eyebrow: string;
  title: string;
  intro: string;
  features: { title: string; text: string }[];
  steps?: { title: string; text: string }[];
  stats?: { value: string; label: string }[];
  formTitle: string;
  formText: string;
  formType: "general" | "employer";
};

export const morePages = {
  "talent-hiring-solutions": {
    path: "/talent-hiring-solutions",
    label: "Talent Hiring Solutions",
    eyebrow: "For employers",
    title: "Your partner in recruitment, staffing & skilling",
    intro:
      "CBSPL India partners with businesses to find, hire and manage the right talent — from permanent and BFSI recruitment to contract staffing, payroll and gig workforce solutions.",
    features: [
      {
        title: "Permanent Recruitment",
        text: "Hire the right talent, the first time — a tailored process, access to a large talent pool and a focus on long-term retention.",
      },
      {
        title: "BFSI Recruitment",
        text: "A dedicated team for banking, financial services and insurance, with candidates pre-screened for regulatory understanding.",
      },
      {
        title: "Contract Staffing",
        text: "Scale up or down for short-term projects or seasonal demand — we handle recruitment, onboarding and payroll.",
      },
      { title: "Campus Hiring", text: "Fresh, cost-effective talent from our network of 500+ partner colleges, with customisable drives." },
      {
        title: "Payroll Services",
        text: "Accurate, on-time salary disbursement with tax and labour-law compliance and secure data handling.",
      },
      {
        title: "Gig Partners",
        text: "Local. Flexible. Reliable. Field staff, customer support, retail staff and delivery fleets on demand.",
      },
    ],
    stats: [
      { value: "28,500+", label: "Gig workers registered" },
      { value: "6,500+", label: "Pincodes covered" },
      { value: "2,000+", label: "Cities covered" },
      { value: "34+", label: "States & UTs" },
    ],
    steps: [
      { title: "Call or apply online", text: "Call us on 0120-4210159 or apply online." },
      { title: "Shortlist for interview", text: "We screen candidates and shortlist the best fits for interview." },
      { title: "Documentation", text: "We handle documentation and background paperwork." },
      { title: "Selection", text: "Final selection and onboarding with your team." },
    ],
    formTitle: "Post a hiring requirement",
    formText: "Our corporate relations team will contact you within one working day.",
    formType: "employer",
  },
  "campus-connect": {
    path: "/campus-connect",
    label: "Campus Connect",
    eyebrow: "For institutions & employers",
    title: "Fuel your growth with fresh talent",
    intro:
      "With tie-ups across 500+ colleges, we connect campuses with industry through hiring drives, live projects and internships.",
    features: [
      { title: "500+ college network", text: "Reach students across our nationwide network of partner colleges." },
      { title: "Cost-effective hiring", text: "Build your team with fresh graduates at a lower cost than experienced hires." },
      { title: "Customisable drives", text: "Campus drives tailored to your roles, locations and timelines." },
      { title: "Live projects & internships", text: "Students work on real business projects in IT, finance, marketing and HR." },
    ],
    steps: [
      { title: "Call or apply online", text: "Call us on 0120-4210159 or apply online." },
      { title: "Shortlist for interview", text: "Candidates are screened and shortlisted for interviews." },
      { title: "Documentation", text: "We handle documentation for shortlisted candidates." },
      { title: "Selection", text: "Final selection and onboarding with your team." },
    ],
    formTitle: "Partner with us for campus hiring",
    formText: "Tell us about your institution or hiring needs and our campus team will get in touch.",
    formType: "employer",
  },
  "channel-partner": {
    path: "/channel-partner",
    label: "Channel Partner",
    eyebrow: "Grow with us",
    title: "Become a channel partner",
    intro:
      "Join our partner network and help learners in your region access quality work-integrated education — with full support from our team.",
    features: [
      { title: "Attractive revenue share", text: "Transparent, rewarding commission on every enrolment." },
      { title: "Marketing support", text: "Ready-to-use brochures, creatives and digital campaigns." },
      { title: "Training & onboarding", text: "Product training and counselling support for your team." },
      { title: "Dedicated manager", text: "A single point of contact for everything you need." },
    ],
    formTitle: "Apply to become a partner",
    formText: "Share your details and our partnerships team will reach out.",
    formType: "employer",
  },
  "scholarship-program": {
    path: "/scholarship-program",
    label: "Scholarship Program",
    eyebrow: "Financial support",
    title: "Scholarship Program",
    intro:
      "We believe finances should never stand in the way of learning. Our scholarships help deserving learners pursue their WILP qualification.",
    features: [
      { title: "Merit scholarships", text: "Fee concessions for learners with strong academic records." },
      { title: "Need-based support", text: "Assistance for learners from economically weaker sections." },
      { title: "Women in work", text: "Special scholarships to encourage working women to upskill." },
      { title: "Defence & families", text: "Concessions for defence personnel and their dependants." },
    ],
    formTitle: "Check your eligibility",
    formText: "Tell us about yourself and a counsellor will guide you through the scholarship options.",
    formType: "general",
  },
  "csr-activities": {
    path: "/csr-activities",
    label: "CSR Activities",
    eyebrow: "Giving back",
    title: "CSR Activities",
    intro:
      "Our corporate social responsibility initiatives focus on education, skill development and community welfare.",
    features: [
      { title: "Skill development", text: "Free vocational training for youth from underserved communities." },
      { title: "Digital literacy", text: "Computer and internet literacy camps in rural areas." },
      { title: "Women empowerment", text: "Livelihood and entrepreneurship programmes for women." },
      { title: "Community welfare", text: "Health, hygiene and awareness drives with local partners." },
    ],
    formTitle: "Collaborate with us",
    formText: "Interested in partnering on a CSR initiative? Get in touch.",
    formType: "employer",
  },
} satisfies Record<string, InfoPage>;

export type LegalPage = {
  path: string;
  label: string;
  title: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

export const legalPages = {
  "privacy-policy": {
    path: "/privacy-policy",
    label: "Privacy Policy",
    title: "Privacy Policy",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Information we collect",
        body: [
          "We collect the information you provide when you submit an enquiry, apply for a programme or contact us — such as your name, email address, phone number and educational details.",
          "We also collect basic usage data (pages visited, device and browser type) to improve our website.",
        ],
      },
      {
        heading: "How we use your information",
        body: [
          "To respond to enquiries, process admissions, provide counselling and share information about our programmes.",
          "We do not sell your personal information to third parties.",
        ],
      },
      {
        heading: "Data security",
        body: ["We use reasonable technical and organisational measures to protect your personal information."],
      },
      {
        heading: "Your rights",
        body: [
          "You may request access to, correction of, or deletion of your personal data at any time by contacting us.",
        ],
      },
    ],
  },
  "refund-policy": {
    path: "/refund-policy",
    label: "Refund Policy",
    title: "Refund Policy",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Eligibility for refund",
        body: [
          "Refund requests must be submitted in writing within the period specified in your admission terms.",
          "Registration and application fees are non-refundable.",
        ],
      },
      {
        heading: "Refund process",
        body: [
          "Approved refunds are processed to the original payment method within 15–30 working days.",
          "Any applicable deductions will be communicated at the time of approval.",
        ],
      },
      {
        heading: "Contact",
        body: ["For refund requests, please contact our support team using the details on the Contact page."],
      },
    ],
  },
  "terms-and-conditions": {
    path: "/terms-and-conditions",
    label: "Terms & Conditions",
    title: "Terms & Conditions",
    updated: "2026-12-08",
    sections: [
      {
        heading: "Use of this website",
        body: [
          "By using this website you agree to these terms. The content is provided for general information about our programmes and may change without notice.",
        ],
      },
      {
        heading: "Admissions",
        body: [
          "Admission to any programme is subject to eligibility criteria, document verification and the rules of the awarding body.",
        ],
      },
      {
        heading: "Intellectual property",
        body: ["All content on this website, including text, logos and course material, is our property and may not be reused without permission."],
      },
      {
        heading: "Governing law",
        body: ["These terms are governed by the laws of India. Disputes are subject to the jurisdiction of courts in Noida, Uttar Pradesh."],
      },
    ],
  },
} satisfies Record<string, LegalPage>;
