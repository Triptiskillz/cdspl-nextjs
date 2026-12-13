// WILP (Work Integrated Learning Programme) catalogue.
// Polytechnic, B-Tech, BBA and MBA: names, durations, eligibility and annual fees are
// from cbsplindia.com/higher-education (Dec 2026). Outcomes and syllabus are SAMPLE copy,
// as are the MSW and Other Courses entries — verify with the academic team before launch.
// Pages only depend on the helper functions at the bottom, so swapping this
// for a CMS / database later is a local change.

export type Category = {
  slug: string;
  title: string; // full name, e.g. "B-Tech"
  description: string;
};

export type Course = {
  slug: string;
  category: string; // Category slug
  title: string;
  summary: string;
  description: string;
  level: "Certificate" | "Diploma" | "Undergraduate" | "Postgraduate";
  duration: string;
  durationISO: string; // ISO 8601 duration for structured data
  mode: "Online" | "Offline" | "Blended";
  eligibility: string;
  /** Annual fee, e.g. "₹45,000 per year" — paid as monthly deductions from salary. */
  fee?: string;
  outcomes: string[];
  syllabus: { title: string; topics: string[] }[];
  updated: string; // ISO date
};

export const wilp = {
  path: "/wilp-program",
  label: "WILP Program",
  eyebrow: "Work Integrated Learning Programme",
  title: "Earn a recognised qualification while you work",
  intro:
    "Learn & earn: our WILP programmes let you earn a monthly salary while you study — with UGC-recognised and UGC/AICTE-approved university partners.",
} as const;

export const categories: Category[] = [
  {
    slug: "polytechnic",
    title: "Polytechnic",
    description: "Diploma-level engineering programmes that build strong technical foundations for working technicians.",
  },
  {
    slug: "b-tech",
    title: "B-Tech",
    description: "Undergraduate engineering degrees designed for working professionals and diploma holders.",
  },
  {
    slug: "bba",
    title: "BBA",
    description: "Undergraduate business programmes that combine management theory with on-the-job learning.",
  },
  {
    slug: "mba",
    title: "MBA",
    description: "Postgraduate management programmes for professionals ready to step into leadership roles.",
  },
  {
    slug: "msw",
    title: "MSW",
    description: "A postgraduate programme in social work for professionals in the development and social sector.",
  },
  {
    slug: "other-courses",
    title: "Other Courses",
    description: "Short certificate and diploma programmes for quick, focused upskilling.",
  },
];

const courses: Course[] = [
  // ── Polytechnic ──────────────────────────────────────────
  {
    slug: "diploma-in-mechanical-engineering",
    category: "polytechnic",
    title: "Diploma in Mechanical Engineering",
    summary: "Core mechanical engineering — design, manufacturing, thermal systems and maintenance.",
    description:
      "A work-integrated diploma covering engineering drawing, manufacturing processes, thermal engineering and machine maintenance, applied directly in your workplace.",
    level: "Diploma",
    duration: "3 years",
    durationISO: "P3Y",
    mode: "Blended",
    eligibility: "10th pass, 12th pass or ITI; age 18–30.",
    fee: "₹45,000 per year",
    outcomes: [
      "Read and create engineering drawings",
      "Understand manufacturing and production processes",
      "Operate and maintain mechanical systems",
      "Apply quality and safety standards on the shop floor",
    ],
    syllabus: [
      { title: "Engineering foundations", topics: ["Applied mathematics", "Applied physics", "Engineering drawing"] },
      { title: "Manufacturing", topics: ["Workshop technology", "Machining", "Welding"] },
      { title: "Thermal & fluids", topics: ["Thermodynamics", "Fluid mechanics", "IC engines"] },
      { title: "Industry project", topics: ["Workplace project", "Maintenance", "Quality control"] },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "diploma-in-electrical-engineering",
    category: "polytechnic",
    title: "Diploma in Electrical Engineering",
    summary: "Electrical circuits, machines, power systems and installation practice.",
    description:
      "A work-integrated diploma in electrical engineering covering circuits, electrical machines, power systems and safe installation practice.",
    level: "Diploma",
    duration: "3 years",
    durationISO: "P3Y",
    mode: "Blended",
    eligibility: "10th pass, 12th pass or ITI; age 18–30.",
    fee: "₹45,000 per year",
    outcomes: [
      "Analyse electrical circuits",
      "Install and maintain electrical machines",
      "Understand power generation and distribution",
      "Follow electrical safety standards",
    ],
    syllabus: [
      { title: "Fundamentals", topics: ["Applied mathematics", "Basic electrical engineering", "Circuits"] },
      { title: "Machines", topics: ["Transformers", "DC machines", "AC machines"] },
      { title: "Power systems", topics: ["Generation", "Transmission", "Distribution"] },
      { title: "Industry project", topics: ["Installation", "Estimation & costing", "Workplace project"] },
    ],
    updated: "2026-12-01",
  },

  {
    slug: "diploma-in-electronics-engineering",
    category: "polytechnic",
    title: "Diploma in Electronics Engineering",
    summary: "Electronic devices, circuits, communication systems and maintenance practice.",
    description:
      "A work-integrated diploma in electronics engineering covering devices, analog and digital circuits, communication systems and equipment maintenance.",
    level: "Diploma",
    duration: "3 years",
    durationISO: "P3Y",
    mode: "Blended",
    eligibility: "10th pass, 12th pass or ITI; age 18–30.",
    fee: "₹45,000 per year",
    outcomes: [
      "Build and test electronic circuits",
      "Work with analog and digital systems",
      "Understand communication equipment",
      "Troubleshoot and maintain electronic devices",
    ],
    syllabus: [
      { title: "Fundamentals", topics: ["Applied mathematics", "Electronic devices", "Circuit theory"] },
      { title: "Circuits", topics: ["Analog electronics", "Digital electronics", "Microcontrollers"] },
      { title: "Systems", topics: ["Communication systems", "Instrumentation", "Consumer electronics"] },
      { title: "Industry project", topics: ["Testing & repair", "Workplace project"] },
    ],
    updated: "2026-12-08",
  },

  // ── B-Tech ───────────────────────────────────────────────
  {
    slug: "b-tech-in-mechanical-engineering",
    category: "b-tech",
    title: "B-Tech in Mechanical Engineering",
    summary: "An engineering degree in design, thermal sciences and manufacturing for working professionals.",
    description:
      "A work-integrated B-Tech that deepens your expertise in machine design, thermal engineering, manufacturing and industrial management.",
    level: "Undergraduate",
    duration: "4 years",
    durationISO: "P4Y",
    mode: "Blended",
    eligibility: "12th pass (Science stream) or diploma pass-out; age 18–30.",
    fee: "₹70,000 per year",
    outcomes: [
      "Design mechanical components and systems",
      "Apply thermal and fluid engineering principles",
      "Plan and optimise manufacturing processes",
      "Lead engineering teams and projects",
    ],
    syllabus: [
      { title: "Engineering sciences", topics: ["Engineering mathematics", "Mechanics", "Materials"] },
      { title: "Design", topics: ["Machine design", "CAD/CAM", "Theory of machines"] },
      { title: "Thermal engineering", topics: ["Heat transfer", "Refrigeration", "Power plants"] },
      { title: "Capstone", topics: ["Industrial engineering", "Workplace project"] },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "b-tech-in-electrical-engineering",
    category: "b-tech",
    title: "B-Tech in Electrical Engineering",
    summary: "An engineering degree in power systems, machines and control for working professionals.",
    description:
      "A work-integrated B-Tech covering power systems, electrical machines, power electronics and control systems.",
    level: "Undergraduate",
    duration: "4 years",
    durationISO: "P4Y",
    mode: "Blended",
    eligibility: "12th pass (Science stream) or diploma pass-out; age 18–30.",
    fee: "₹70,000 per year",
    outcomes: [
      "Design and analyse power systems",
      "Work with power electronics and drives",
      "Apply control systems engineering",
      "Manage electrical projects end to end",
    ],
    syllabus: [
      { title: "Engineering sciences", topics: ["Engineering mathematics", "Network analysis", "Electronics"] },
      { title: "Machines & power", topics: ["Electrical machines", "Power systems", "Protection"] },
      { title: "Advanced topics", topics: ["Power electronics", "Control systems", "Renewable energy"] },
      { title: "Capstone", topics: ["Workplace project"] },
    ],
    updated: "2026-12-01",
  },

  {
    slug: "b-tech-in-electronics-engineering",
    category: "b-tech",
    title: "B-Tech in Electronics Engineering",
    summary: "An engineering degree in electronic systems, embedded design and communication.",
    description:
      "A work-integrated B-Tech covering electronic circuits, embedded systems, signal processing and communication engineering for working professionals.",
    level: "Undergraduate",
    duration: "4 years",
    durationISO: "P4Y",
    mode: "Blended",
    eligibility: "12th pass (Science stream) or diploma pass-out; age 18–30.",
    fee: "₹70,000 per year",
    outcomes: [
      "Design analog and digital electronic systems",
      "Develop embedded and microcontroller applications",
      "Apply signal processing and communication principles",
      "Lead electronics projects in industry",
    ],
    syllabus: [
      { title: "Engineering sciences", topics: ["Engineering mathematics", "Network analysis", "Electronic devices"] },
      { title: "Core electronics", topics: ["Analog circuits", "Digital design", "Microprocessors"] },
      { title: "Advanced topics", topics: ["Embedded systems", "Signal processing", "Communication engineering"] },
      { title: "Capstone", topics: ["Workplace project"] },
    ],
    updated: "2026-12-08",
  },

  // ── BBA ──────────────────────────────────────────────────
  {
    slug: "bba-in-marketing-management",
    category: "bba",
    title: "BBA in Marketing Management",
    summary: "Business fundamentals with a specialisation in marketing, sales and branding.",
    description:
      "A work-integrated BBA that builds business fundamentals and specialises in marketing strategy, sales, consumer behaviour and digital marketing.",
    level: "Undergraduate",
    duration: "3 years",
    durationISO: "P3Y",
    mode: "Blended",
    eligibility: "12th pass (any stream); age 18–30.",
    fee: "₹45,000 per year",
    outcomes: [
      "Understand core business functions",
      "Plan marketing and sales strategies",
      "Analyse consumer behaviour",
      "Run digital marketing campaigns",
    ],
    syllabus: [
      { title: "Business foundations", topics: ["Principles of management", "Economics", "Accounting"] },
      { title: "Marketing", topics: ["Marketing management", "Consumer behaviour", "Sales management"] },
      { title: "Specialisation", topics: ["Brand management", "Digital marketing", "Retail"] },
      { title: "Capstone", topics: ["Workplace project"] },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "bba-in-human-resource-management",
    category: "bba",
    title: "BBA in Human Resource Management",
    summary: "People management, recruitment and HR operations for working professionals.",
    description:
      "A work-integrated BBA covering recruitment, training, employee relations and HR operations — applied directly in your workplace.",
    level: "Undergraduate",
    duration: "3 years",
    durationISO: "P3Y",
    mode: "Blended",
    eligibility: "12th pass (any stream); age 18–30.",
    fee: "₹45,000 per year",
    outcomes: [
      "Run recruitment and onboarding processes",
      "Support training and employee development",
      "Handle payroll, compliance and HR records",
      "Build positive employee relations",
    ],
    syllabus: [
      { title: "Business foundations", topics: ["Principles of management", "Economics", "Accounting"] },
      { title: "HR core", topics: ["Human resource management", "Recruitment & selection", "Training & development"] },
      { title: "Specialisation", topics: ["Labour laws", "Compensation & payroll", "Employee relations"] },
      { title: "Capstone", topics: ["Workplace project"] },
    ],
    updated: "2026-12-08",
  },

  // ── MBA ──────────────────────────────────────────────────
  {
    slug: "mba-in-marketing",
    category: "mba",
    title: "MBA in Marketing",
    summary: "Advanced marketing strategy, brand leadership and analytics for managers.",
    description:
      "A work-integrated MBA that develops strategic marketing, brand management, marketing analytics and leadership skills.",
    level: "Postgraduate",
    duration: "2 years",
    durationISO: "P2Y",
    mode: "Blended",
    eligibility: "Graduate in any stream; age 18–35.",
    fee: "₹48,000 per year",
    outcomes: [
      "Build and execute marketing strategy",
      "Lead brands and product portfolios",
      "Make data-driven marketing decisions",
      "Manage teams and budgets",
    ],
    syllabus: [
      { title: "Management core", topics: ["Organisational behaviour", "Managerial economics", "Finance"] },
      { title: "Marketing core", topics: ["Strategic marketing", "Consumer insights", "Marketing research"] },
      { title: "Specialisation", topics: ["Brand management", "Marketing analytics", "B2B marketing"] },
      { title: "Capstone", topics: ["Workplace project"] },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "mba-in-human-resource",
    category: "mba",
    title: "MBA in Human Resource",
    summary: "Strategic HR, talent management and employee relations for managers.",
    description:
      "A work-integrated MBA covering strategic HRM, talent acquisition, performance management, labour laws and employee relations.",
    level: "Postgraduate",
    duration: "2 years",
    durationISO: "P2Y",
    mode: "Blended",
    eligibility: "Graduate in any stream; age 18–35.",
    fee: "₹48,000 per year",
    outcomes: [
      "Design HR strategy aligned to business goals",
      "Manage recruitment and talent development",
      "Run performance and compensation systems",
      "Apply labour laws and handle employee relations",
    ],
    syllabus: [
      { title: "Management core", topics: ["Organisational behaviour", "Managerial economics", "Finance"] },
      { title: "HR core", topics: ["Strategic HRM", "Talent acquisition", "Training & development"] },
      { title: "Specialisation", topics: ["Compensation", "Labour laws", "HR analytics"] },
      { title: "Capstone", topics: ["Workplace project"] },
    ],
    updated: "2026-12-01",
  },

  // ── MSW ──────────────────────────────────────────────────
  {
    slug: "master-of-social-work",
    category: "msw",
    title: "Master of Social Work (MSW)",
    summary: "Professional social work practice, community development and welfare administration.",
    description:
      "A work-integrated MSW for professionals in NGOs, CSR and the development sector, covering social work methods, community development and welfare policy.",
    level: "Postgraduate",
    duration: "2 years",
    durationISO: "P2Y",
    mode: "Blended",
    eligibility: "Graduation in any discipline, currently employed.",
    outcomes: [
      "Apply professional social work methods",
      "Plan and run community development programmes",
      "Understand social welfare policy and law",
      "Manage NGO and CSR projects",
    ],
    syllabus: [
      { title: "Foundations", topics: ["History of social work", "Sociology", "Psychology"] },
      { title: "Methods", topics: ["Case work", "Group work", "Community organisation"] },
      { title: "Specialisation", topics: ["CSR", "Welfare administration", "Project management"] },
      { title: "Field work", topics: ["Supervised field work", "Workplace project"] },
    ],
    updated: "2026-12-01",
  },

  // ── Other courses ────────────────────────────────────────
  {
    slug: "certificate-in-operations-management",
    category: "other-courses",
    title: "Certificate in Operations Management",
    summary: "Practical operations, supply chain and process improvement skills.",
    description:
      "A short certificate covering operations planning, supply chain basics, inventory and process improvement for supervisors and team leads.",
    level: "Certificate",
    duration: "6 months",
    durationISO: "P6M",
    mode: "Online",
    eligibility: "Class 12 pass, currently employed.",
    outcomes: [
      "Plan and schedule operations",
      "Manage inventory and supply chains",
      "Apply lean and quality tools",
      "Measure operational performance",
    ],
    syllabus: [
      { title: "Operations basics", topics: ["Planning", "Scheduling", "Capacity"] },
      { title: "Supply chain", topics: ["Procurement", "Inventory", "Logistics"] },
      { title: "Improvement", topics: ["Lean", "Six Sigma basics", "KPIs"] },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "certificate-in-marketing-management",
    category: "other-courses",
    title: "Certificate in Marketing Management",
    summary: "Essential marketing, sales and digital skills in a short format.",
    description:
      "A short certificate that teaches marketing fundamentals, sales techniques and digital marketing for working professionals.",
    level: "Certificate",
    duration: "6 months",
    durationISO: "P6M",
    mode: "Online",
    eligibility: "Class 12 pass, currently employed.",
    outcomes: [
      "Understand the marketing mix",
      "Improve sales and negotiation skills",
      "Use digital marketing channels",
      "Measure campaign results",
    ],
    syllabus: [
      { title: "Marketing basics", topics: ["Marketing mix", "Segmentation", "Positioning"] },
      { title: "Sales", topics: ["Selling skills", "Negotiation", "CRM"] },
      { title: "Digital", topics: ["Social media", "SEO basics", "Analytics"] },
    ],
    updated: "2026-12-01",
  },
  {
    slug: "diploma-in-hotel-management",
    category: "other-courses",
    title: "Diploma in Hotel Management",
    summary: "Hands-on hotel operations — front office, housekeeping and F&B service.",
    description:
      "A diploma for hospitality staff covering front office, housekeeping, food production and food & beverage service.",
    level: "Diploma",
    duration: "1 year",
    durationISO: "P1Y",
    mode: "Blended",
    eligibility: "Class 12 pass, currently employed in hospitality.",
    outcomes: [
      "Handle front-office operations",
      "Manage housekeeping standards",
      "Deliver food & beverage service",
      "Communicate professionally with guests",
    ],
    syllabus: [
      { title: "Front office & housekeeping", topics: ["Reservations", "Guest relations", "Room standards"] },
      { title: "Food & beverage", topics: ["Food production", "F&B service", "Hygiene"] },
      { title: "Professional skills", topics: ["Communication", "Grooming", "Workplace project"] },
    ],
    updated: "2026-12-01",
  },
];

export function getCategories() {
  return categories;
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export function getCourses(category?: string) {
  return category ? courses.filter((c) => c.category === category) : courses;
}

export function getCourse(category: string, slug: string) {
  return courses.find((c) => c.category === category && c.slug === slug);
}

export function categoryPath(c: Pick<Category, "slug">) {
  return `${wilp.path}/${c.slug}`;
}

export function coursePath(c: Pick<Course, "category" | "slug">) {
  return `${wilp.path}/${c.category}/${c.slug}`;
}
