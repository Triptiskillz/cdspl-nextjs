// CSR Activities page copy, from "CSR Activities.docx" (Dec 2026). The document also asks for a separate section per
// programme, a dedicated VHEDC partner section and a prominent vision — see src/components/CsrSections.tsx.

export const csrHero = {
  title: "CSR Activities",
  tagline: "Empowering Communities Through Education, Skills & Employment",
};

export const csrAbout = [
  "At Myskillsversity, we believe that education, skill development, and employment opportunities are the key drivers of social and economic transformation.",
  "Through our CSR initiatives, we are committed to creating meaningful opportunities for underprivileged communities, students, youth, and individuals who aspire to build a better future.",
  "Our CSR initiatives are implemented in collaboration with VHEDC (Vidya Higher Education and Development Council), a Non-Governmental Organization (NGO), focusing on inclusive growth and sustainable community development.",
];

export type CsrProgram = { id: string; name: string; title: string; text: string; listTitle: string; points: string[] };

export const csrProgramsTitle = "Our Key CSR Programs";

export const csrPrograms: CsrProgram[] = [
  {
    id: "education",
    name: "Education",
    title: "Making Education Accessible to All",
    text: "We aim to make quality education accessible to students from economically weaker and underserved communities.",
    listTitle: "Our initiatives focus on:",
    points: [
      "Promoting educational awareness and accessibility.",
      "Supporting students from underprivileged backgrounds.",
      "Encouraging higher education and lifelong learning.",
      "Providing guidance and academic support.",
      "Creating equal learning opportunities for all.",
    ],
  },
  {
    id: "skilling",
    name: "Skilling",
    title: "Building Skills for a Better Future",
    text: "We focus on empowering youth with industry-relevant skills that help them become confident, capable, and future-ready.",
    listTitle: "Our initiatives include:",
    points: [
      "Vocational and professional skill development.",
      "Digital literacy and computer education.",
      "Industry-oriented training programs.",
      "Personality development and soft skills training.",
      "Practical learning and career readiness.",
    ],
  },
  {
    id: "employability",
    name: "Employability",
    title: "Creating Pathways to Employment",
    text: "Our employability initiatives aim to bridge the gap between education and employment by preparing individuals for real-world career opportunities.",
    listTitle: "Our initiatives focus on:",
    points: [
      "Career guidance and counselling.",
      "Resume building and interview preparation.",
      "Job readiness and workplace training.",
      "Connecting skilled candidates with employment opportunities.",
      "Supporting youth in achieving financial independence.",
    ],
  },
];

export const csrPartner = {
  heading: "Our CSR Implementation Partner",
  name: "VHEDC – Vidya Higher Education and Development Council",
  short: "VHEDC",
  paragraphs: [
    "VHEDC is our NGO partner for implementing CSR initiatives across Education, Skilling, and Employability.",
    "Through this collaboration, we work towards creating inclusive opportunities, empowering underserved communities, developing skilled individuals, and promoting sustainable livelihood opportunities.",
  ],
};

export const csrVision = {
  heading: "Our Vision",
  text: "To build an educated, skilled, and empowered society where every individual gets equal opportunities to learn, grow, and achieve financial independence.",
  closing: ["We Educate.", "We Empower.", "We Transform"],
};
