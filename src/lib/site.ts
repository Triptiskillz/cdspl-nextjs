// Central site configuration — edit these values to rebrand the whole site.
// Everything (metadata, JSON-LD, sitemap, footer, OG image) reads from here.

export const siteConfig = {
  name: "Myskillsversity",
  shortName: "Myskillsversity",
  tagline: "Build Your Skills. Build Your Future.",
  motto: "Learn · Upskill · Grow",
  description:
    "Myskillsversity by CBSPL India connects skills with opportunity — Work Integrated Learning Programmes (Polytechnic, B-Tech, BBA and MBA) with UGC/AICTE-approved university partners, plus recruitment, staffing and campus hiring for employers.",
  // Company behind the brand (from cbsplindia.com)
  company: "CBSPL India",
  legalName: "Chiranjivi Business Solution (OPC) Private Limited",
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
    label: "Corporate Office",
    street: "2nd Floor, H-105, Sector-63",
    city: "Noida",
    region: "Uttar Pradesh",
    postalCode: "201301",
    country: "IN",
  },
  registeredOffice: "Bhatwaliya, P.S. Sangrampur, East Champaran, Motihari, Bihar 845417",
  social: {
    twitter: "", // X handle not verified on cbsplindia.com — add e.g. "@cbsplindia" if correct
    links: [
      "https://www.linkedin.com/company/chiranjivi-business-solutions-opc-pvt-ltd",
      "https://www.facebook.com/people/CBSPL-India/100081820855511/",
      "https://www.youtube.com/channel/UCy1LFOASjmfD05e00d0OZPA",
    ] as string[],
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

// Recruiters shown on cbsplindia.com (client logos).
export const recruiters = [
  "Airtel", "Amazon", "Flipkart", "Swiggy", "Zomato", "TCS", "Tech Mahindra", "upGrad", "Zepto", "Lenskart",
  "Aditya Birla Capital", "ICICI", "Kotak Life", "Tata Capital", "RBL Bank", "DBS", "Canara HSBC", "AU Bank",
] as const;

// Clients shown on cbsplindia.com ("Our Clients" and "Our BFSI Clients", Dec 2026).
// The site shows logos only; names below are read from the logo file names.
export const clients = [
  "Airtel", "Amazon", "BigBasket", "DBS Bank", "Cars24", "EbixCash", "Flipkart", "IndiaMART", "Jindal", "Justdial", "Lenskart",
  "Okaya", "OYO", "Reliance", "Spinny", "Swiggy", "Tata", "TCS", "Tech Mahindra", "upGrad", "Zepto", "Zomato",
] as const;
export const bfsiClients = [
  "Aditya Birla Capital", "AU Small Finance Bank", "Canara HSBC Life", "DBS Bank", "EFL", "Fincare", "Fincorp", "HDFC Sales", "HFS",
  "ICICI", "IndusInd Bank", "JM Financial", "Kinara Capital", "Kotak Life Insurance", "Motilal Oswal", "MyMoney", "Ratnaafin",
  "RBL Bank", "Reliance", "Rupeek", "Shubham Finance", "SMC Finance", "Svarkarma", "Tata Capital", "Utkarsh Small Finance Bank", "Vastu",
] as const;

export const industries = [
  "Pharma & Healthcare", "Electronics", "Electricals", "IT & Telecom", "Infrastructure", "FMCG", "Retail",
  "FMCD", "Office Automation", "E-commerce", "Logistics", "BFSI", "Media & Entertainment", "Automotive",
] as const;

export function fullAddress() {
  const a = siteConfig.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
