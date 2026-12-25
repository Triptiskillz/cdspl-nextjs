// Central site configuration — edit these values to rebrand the whole site.
// Everything (metadata, JSON-LD, sitemap, footer, OG image) reads from here.

export const siteConfig = {
  name: "MySkillsVersity",
  shortName: "MySkillsVersity",
  tagline: "Build Your Skills. Build Your Future.",
  motto: "Learn · Upskill · Grow",
  description:"Myskillsversity is committed to bridging the gap between education, skills and employment. We empower individuals through Work Integrated Learning Programmes (WILP), industry-oriented training, higher education and career opportunities. Our mission is to make quality education accessible while enabling candidates to learn, earn and grow professionally. We also collaborate with employers and educational institutions to create meaningful career pathways and build a skilled workforce for the future.",
  // NEXT_PUBLIC_SITE_URL wins; on Vercel fall back to the project's production domain.
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000")
  ).replace(/\/$/, ""),
  locale: "en_IN",
  // Main contact email: shown across the site and the default inbox for enquiries (see lib/mail.ts).
  email: "info@myskillsversity.com",
  admissionEmail: "admission@myskillsversity.com",
  phone: "0120-4210159",
  phoneHref: "+911204210159",
  address: {
    street: "2nd Floor, H-105, Sector-63",
    city: "Noida",
    region: "Uttar Pradesh",
    postalCode: "201301",
    country: "IN",
  },
  social: {
    // Paste each page URL here: its icon becomes a link once set (LinkedIn: footer and contact page; Instagram: footer).
    linkedin: "https://www.linkedin.com/company/vhedc-vidya-higher-education-and-development-council/",
    instagram: "",
  },
  keywords: [
    "WILP",
    "work integrated learning programme",
    "B-Tech for working professionals",
    "MBA for working professionals",
    "polytechnic diploma",
    "BBA",
    "MSW",
  ],
} as const;

// Headline numbers shown on the home and about pages — all verifiable on cbsplindia.com.
export const siteStats = [
  { value: "500+", label: "College tie-ups", icon: "building" },
  { value: "28,500+", label: "Gig workers registered", icon: "users" },
  { value: "2,000+", label: "Cities covered", icon: "pin" },
  { value: "4", label: "University partners", icon: "cap" },
] as const;

// University partners for WILP (cbsplindia.com/higher-education).
// Logos copied from cbsplindia.com into /public/partners.
const uni = (f: string) => `/partners/${f}.jpeg`;
export const universityPartners = [
  { name: "Sikkim Skill University", logo: uni("sikkim-skill-university") },
  { name: "Orchid University", logo: uni("orchid-university") },
  { name: "Asian International University", logo: uni("asian-international-university") },
  { name: "Mangalayatan University", logo: uni("mangalayatan-university") },
] as const;

// Clients shown on cbsplindia.com ("Our Clients" and "Our BFSI Clients", Dec 2026).
// Logos (150×100 PNG) copied from cbsplindia.com into /public/clients; names read from the logo file names.
// cbsplindia.com's corporate DBS logo is missing, so both lists use the BFSI one.
export type Client = { name: string; logo: string };
export const clients: Client[] = [
  { name: "Airtel", logo: "/clients/corporate/airtel.png" },
  { name: "Amazon", logo: "/clients/corporate/amazon.png" },
  { name: "BigBasket", logo: "/clients/corporate/bigbasket.png" },
  { name: "DBS Bank", logo: "/clients/bfsi/DBS.png" },
  { name: "Cars24", logo: "/clients/corporate/cars24.png" },
  { name: "EbixCash", logo: "/clients/corporate/ebixcash.png" },
  { name: "Flipkart", logo: "/clients/corporate/flipkart.png" },
  { name: "IndiaMART", logo: "/clients/corporate/indiamart.png" },
  { name: "Jindal", logo: "/clients/corporate/jindal.png" },
  { name: "Justdial", logo: "/clients/corporate/justdial.png" },
  { name: "Lenskart", logo: "/clients/corporate/lenskart.png" },
  { name: "Okaya", logo: "/clients/corporate/okaya.png" },
  { name: "OYO", logo: "/clients/corporate/oyo.png" },
  { name: "Reliance", logo: "/clients/corporate/reliance.png" },
  { name: "Spinny", logo: "/clients/corporate/spinny.png" },
  { name: "Swiggy", logo: "/clients/corporate/swiggy.png" },
  { name: "Tata", logo: "/clients/corporate/tata.png" },
  { name: "TCS", logo: "/clients/corporate/tcs.png" },
  { name: "Tech Mahindra", logo: "/clients/corporate/techmahindra.png" },
  { name: "upGrad", logo: "/clients/corporate/upgrad.png" },
  { name: "Zepto", logo: "/clients/corporate/zepto.png" },
  { name: "Zomato", logo: "/clients/corporate/zomato.png" },
];
export const bfsiClients: Client[] = [
  { name: "Aditya Birla Capital", logo: "/clients/bfsi/adityabirlacapital.png" },
  { name: "AU Small Finance Bank", logo: "/clients/bfsi/AU.png" },
  { name: "Canara HSBC Life", logo: "/clients/bfsi/CanaraHSBC.png" },
  { name: "DBS Bank", logo: "/clients/bfsi/DBS.png" },
  { name: "EFL", logo: "/clients/bfsi/efl.png" },
  { name: "Fincare", logo: "/clients/bfsi/fincare.png" },
  { name: "Fincorp", logo: "/clients/bfsi/Fincorp.png" },
  { name: "HDFC Sales", logo: "/clients/bfsi/HDFCsales.png" },
  { name: "HFS", logo: "/clients/bfsi/hfs.png" },
  { name: "ICICI", logo: "/clients/bfsi/icici.png" },
  { name: "IndusInd Bank", logo: "/clients/bfsi/InduslndBank.png" },
  { name: "JM Financial", logo: "/clients/bfsi/jmfinancial.png" },
  { name: "Kinara Capital", logo: "/clients/bfsi/KinaraCapital.png" },
  { name: "Kotak Life Insurance", logo: "/clients/bfsi/kotallifeinsurance.png" },
  { name: "Motilal Oswal", logo: "/clients/bfsi/MotilalOswal.png" },
  { name: "MyMoney", logo: "/clients/bfsi/mymoney.png" },
  { name: "Ratnaafin", logo: "/clients/bfsi/Ratnaafin.png" },
  { name: "RBL Bank", logo: "/clients/bfsi/RBLbank.png" },
  { name: "Reliance", logo: "/clients/bfsi/reliance.png" },
  { name: "Rupeek", logo: "/clients/bfsi/Rupeek.png" },
  { name: "Shubham Finance", logo: "/clients/bfsi/shubhamfinancecompany.png" },
  { name: "SMC Finance", logo: "/clients/bfsi/smcfinance.png" },
  { name: "Svarkarma", logo: "/clients/bfsi/svarkarma.png" },
  { name: "Tata Capital", logo: "/clients/bfsi/tatacapital.png" },
  { name: "Utkarsh Small Finance Bank", logo: "/clients/bfsi/UtkarshSmallFinanceBank.png" },
  { name: "Vastu", logo: "/clients/bfsi/vastu.png" },
];

export const industries = [
  "Pharma & Healthcare", "Electronics", "Electricals", "IT & Telecom", "Infrastructure", "FMCG", "Retail",
  "FMCD", "Office Automation", "E-commerce", "Logistics", "BFSI", "Media & Entertainment", "Automotive",
] as const;

const industrySlug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
/** Isometric illustration in brand red, drawn for this site. */
export const industryArt = (name: (typeof industries)[number]) => `/industries/3d/${industrySlug(name)}.svg`;

/** Typical roles in each industry, shown on the Talent Hiring cards. */
export const industryRoles: Record<(typeof industries)[number], string> = {
  "Pharma & Healthcare": "Medical reps, lab, nursing aides",
  Electronics: "Assembly, testing, repair",
  Electricals: "Electricians, technicians",
  "IT & Telecom": "Support, field, network",
  Infrastructure: "Site engineers, supervisors",
  FMCG: "Sales, merchandising",
  Retail: "Store staff, cashiers",
  FMCD: "Promoters, installation, service",
  "Office Automation": "Service engineers, sales",
  "E-commerce": "Packing, delivery, support",
  Logistics: "Warehouse, drivers, dispatch",
  BFSI: "Field sales, collections",
  "Media & Entertainment": "Production, promotions",
  Automotive: "Assembly, quality, service",
};

/** Client totals given by the client (Dec 2026); more than the logos we have. */
export const clientStats = [
  { value: "22+", label: "Corporate Clients" },
  { value: "100+", label: "BFSI Clients" },
] as const;

/** "Our results in numbers" on Talent Hiring, in the client's order (Dec 2026). */
export const talentResults = [
  { value: "100+", label: "Clients" },
  { value: "400+", label: "Gig Partners" },
  { value: "500+", label: "Colleges Tie-ups" },
  { value: "20+", label: "States Covered" },
  { value: "10K+", label: "Placed Candidates" },
] as const;

export function fullAddress() {
  const a = siteConfig.address;
  return `${a.street}, ${a.city}, ${a.region} – ${a.postalCode}`;
}

/** URL-encoded office address for Google Maps links and embeds. */
export function mapQuery() {
  const a = siteConfig.address;
  return encodeURIComponent(`${a.street}, ${a.city}, ${a.region} ${a.postalCode}`);
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
