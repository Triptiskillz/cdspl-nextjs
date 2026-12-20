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

export function fullAddress() {
  const a = siteConfig.address;
  return `${a.street}, ${a.city}, ${a.region} ${a.postalCode}`;
}

export function absoluteUrl(path = "/") {
  return `${siteConfig.url}${path.startsWith("/") ? path : `/${path}`}`;
}
