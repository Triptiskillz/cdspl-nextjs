// Answers for the website chat assistant. Edit replies here — the widget matches
// a visitor's message against `keywords` and replies with the first topic that fits.
import { siteConfig } from "./site";

export type ChatLink = { label: string; href: string };
export type ChatTopic = {
  id: string;
  label: string; // quick-reply chip text
  keywords: string[];
  reply: string;
  links?: ChatLink[];
};

export const chatTopics: ChatTopic[] = [
  {
    id: "programmes",
    label: "Programmes",
    keywords: ["programme", "program", "course", "diploma", "degree", "polytechnic", "b-tech", "btech", "bba", "mba", "wilp", "study"],
    reply:
      "We offer Work Integrated Learning Programmes with UGC/AICTE-approved university partners: Polytechnic diplomas (Mechanical, Electrical), B-Tech (Mechanical, Electrical), BBA (Marketing, Hospitality & Hotel Management), MBA (Marketing, HR) and MSW.",
    links: [{ label: "Browse all programmes", href: "/wilp-program" }],
  },
  {
    id: "fees",
    label: "Fees",
    keywords: ["fee", "fees", "cost", "price", "charges", "amount", "kitna", "paisa", "money"],
    reply:
      "Annual fees: Polytechnic ₹45,000 · BBA ₹45,000 · MBA ₹48,000 · B-Tech ₹70,000. There's no upfront payment — fees are paid as monthly deductions from your salary.",
    links: [{ label: "Browse programmes & fees", href: "/wilp-program" }],
  },
  {
    id: "eligibility",
    label: "Eligibility",
    keywords: ["eligib", "qualification", "age", "10th", "12th", "iti", "graduate", "admission", "apply", "requirement"],
    reply:
      "Polytechnic: 10th, 12th or ITI pass. B-Tech: 12th (Science) or diploma. BBA: 12th pass. MBA: graduate in any stream. Age 18–30 (18–35 for MBA).",
    links: [{ label: "Apply / enquire", href: "/contact" }],
  },
  {
    id: "learn-earn",
    label: "Learn & earn",
    keywords: ["earn", "job", "salary", "work", "working", "placement", "stipend", "employ"],
    reply:
      "With learn & earn you work with one of our partner companies and earn a monthly salary while studying for your diploma or degree — no career break needed.",
    links: [{ label: "Explore WILP programmes", href: "/wilp-program" }],
  },
  {
    id: "employers",
    label: "Hire talent",
    keywords: ["hire", "hiring", "recruit", "staff", "employer", "manpower", "gig", "company", "outsourc"],
    reply:
      "For employers we provide recruitment, staffing, gig workforce (28,500+ registered workers across 2,000+ cities) and campus hiring through 500+ partner colleges.",
    links: [
      { label: "Talent hiring solutions", href: "/talent-hiring-solutions" },
      { label: "Campus connect", href: "/campus-connect" },
    ],
  },
  {
    id: "scholarship",
    label: "Scholarships",
    keywords: ["scholarship", "discount", "free", "concession"],
    reply: "Yes — merit and need-based scholarships are available. A counsellor can check what you qualify for.",
    links: [{ label: "Scholarship program", href: "/scholarship-program" }],
  },
  {
    id: "contact",
    label: "Contact",
    keywords: ["contact", "call", "phone", "number", "email", "address", "office", "visit", "where", "location"],
    reply: `Call us on ${siteConfig.phone} or email ${siteConfig.email}. Our office is at ${siteConfig.address.street}, ${siteConfig.address.city}.`,
    links: [{ label: "Contact page", href: "/contact" }],
  },
];

const greetings = ["hi", "hello", "hey", "namaste", "hii", "good morning", "good evening"];

export function findReply(text: string): { reply: string; links?: ChatLink[]; handoff?: boolean } {
  const t = text.toLowerCase();
  if (greetings.some((g) => t.trim() === g || t.startsWith(`${g} `))) {
    return { reply: "Hello! 👋 Ask me about programmes, fees, eligibility or hiring — or tap one of the options below." };
  }
  if (/counsel|talk|human|agent|callback|call me|speak/.test(t)) {
    return { reply: "Sure! Leave your details and a counsellor will get back to you shortly.", handoff: true };
  }
  const topic = chatTopics.find((c) => c.keywords.some((k) => t.includes(k)));
  if (topic) return { reply: topic.reply, links: topic.links };
  return {
    reply: "I'm not sure about that one. Leave your details and a counsellor will answer your question personally.",
    handoff: true,
  };
}
