// Stock photos, saved locally in
// /public/photos so they load fast and never time out: files named pexels-<id>.jpg are from Pexels
// (https://www.pexels.com/photo/<id>/, free licence: https://www.pexels.com/license/), the rest from Unsplash
// (https://unsplash.com/license). Use each photo in one place only; category photos are the exception, they
// mark the same category wherever it appears. People shown should be Indian. To use your own photo, drop it in
// /public/photos and change the path here (e.g. src: "/photos/our-campus.jpg").

const u = (id: string) => `/photos/${id}.jpg`;

export const images = {
  hero: { src: u("pexels-4622108"), alt: "Indian college students studying with a laptop on the campus lawn" },
  heroSecondary: { src: u("pexels-4307817"), alt: "Working professional studying online on a laptop" },
  why: { src: u("pexels-40719519"), alt: "Indian team in a conference room after a successful meeting" },
  classroom: { src: u("pexels-41816745"), alt: "Students attending a lecture at an Indian college" },
  employer: { src: u("pexels-4308105"), alt: "Two Indian colleagues talking over work on a laptop" },
  cta: { src: u("pexels-39006532"), alt: "Indian college students sitting together on campus" },
  campus: { src: u("pexels-13019686"), alt: "Two Indian graduates smiling outdoors" },
  workStudy: { src: u("1686249959385-ee6c7dcdf0ec"), alt: "Young working professional studying on a laptop" },
  collegeBuilding: { src: u("1583050993230-063b163ae2df"), alt: "College building and garden in Delhi" },
} as const;

export const blogImages: Record<string, { src: string; alt: string }> = {
  "what-is-wilp": { src: u("pexels-31786661"), alt: "Two professionals looking at a laptop together" },
  "b-tech-for-working-professionals": { src: u("pexels-33671149"), alt: "Technician working on an air-conditioning unit in a New Delhi workshop" },
  "choosing-between-bba-and-mba": { src: u("pexels-4308091"), alt: "Two Indian colleagues smiling as they work on a laptop" },
};

export const categoryImages: Record<string, { src: string; alt: string }> = {
  polytechnic: { src: u("pexels-37371667"), alt: "Young engineer adjusting equipment in a laboratory in India" },
  "b-tech": { src: u("pexels-35872217"), alt: "Technician repairing electronics in a New Delhi workshop" },
  bba: { src: u("1460925895917-afdab827c52f"), alt: "Business analytics dashboard on a laptop" },
  mba: { src: u("pexels-40719520"), alt: "Indian business team in a conference room" },
  msw: { src: u("1609252509229-364936a1d1a2"), alt: "Village women sitting in a circle for a community group meeting" },
  "other-courses": { src: u("pexels-16504591"), alt: "Student reading a book in a Delhi library" },
};

// Hero photos for inner pages.
export const pageImages = {
  about: images.hero,
  contact: images.heroSecondary,
  blogs: { src: u("1566746631278-37f6e978d02c"), alt: "Man reading on a tablet beside a window with a city view" },
  wilp: { src: u("1722573783625-eceb04251036"), alt: "Students in a seminar hall in Kochi" },
} as const;

const photo = (id: string, alt: string) => ({ src: u(id), alt });

// Photos for Job + Diploma course pages, keyed by "category/course" like diplomaDocs (jobDiploma.ts).
type Photo = { src: string; alt: string };
export const diplomaImages: Record<string, { hero: Photo; training: Photo[]; jobs: Photo }> = {
  "polytechnic/diploma-in-electrical-engineering": {
    hero: photo("pexels-36892097", "Technician repairing a streetlight on a pole in India"),
    training: [
      photo("1659261658551-f92c4780499c", "Hands working on a circuit board"),
      photo("1565608438257-fac3c27beb36", "Testing a circuit with a digital multimeter"),
    ],
    jobs: photo("1473341304170-971dccb5ac1e", "High-voltage power transmission lines at sunset"),
  },
  "polytechnic/diploma-in-mechanical-engineering": {
    hero: photo("pexels-40537849", "Indian worker in a hard hat operating heavy machinery"),
    training: [
      photo("1504328345606-18bbc8c9d7d1", "Welder in a protective mask joining metal"),
      photo("1537462715879-360eeb61a0ad", "Close-up of mechanical suspension and engine parts"),
    ],
    jobs: photo("1504917595217-d4dc5ebe6122", "Worker grinding a steel beam with sparks flying"),
  },
};

// Photos for Job + Degree course pages, keyed like courseDocs (jobDegree.ts). Courses not listed use their category photo.
export const degreeImages: Record<string, { hero: Photo; careers: Photo }> = {
  "mba/mba-in-marketing": {
    hero: photo("pexels-8837758", "Marketing professional working with a laptop and phone"),
    careers: photo("1533750349088-cd871a92f312", "Desk with marketing books and a sheet titled Marketing Strategy"),
  },
  "mba/mba-in-human-resource": {
    hero: photo("pexels-7580706", "HR professional talking with a colleague at a desk"),
    careers: photo("pexels-7580938", "HR professional going through documents at a desk"),
  },
};

// Photos on the MSW course page.
export const mswImages = {
  hero: photo("1609252509229-364936a1d1a2", "Village women sitting in a circle for a community group meeting"),
  homeLocation: photo("1768052271115-3a01d2b042b9", "Woman and children walking through an Indian village"),
  sectors: photo("1759738101500-6d8d522b2681", "Women and children in an Indian village"),
};

// Photos for the "More" pages, one per section, chosen to match each section's text.
export const moreImages = {
  "scholarship-program": {
    banner: photo("pexels-16504590", "Student reading in a Delhi library"),
    overview: photo("pexels-4307970", "Young Indian woman studying on a laptop at home"),
    mba: photo("1659353221405-29b7d087f9e5", "Young manager in a suit using a tablet"),
    msw: photo("1708593337380-6f97a307696f", "Women from a village sitting together"),
    studyWork: photo("1499951360447-b19be8fe80f5", "Work-from-home desk with a laptop and monitor"),
    benefits: photo("pexels-4308100", "Two people going over notes beside a laptop"),
    form: photo("1675664533677-2f3479b85c20", "Student in Delhi working on a laptop with a backpack beside them"),
    // One per step, in the order of scholarshipProcess (src/lib/scholarship.ts).
    steps: [
      photo("1654262609484-76d1a8f3b016", "Young man filling in an online application on a laptop"),
      photo("1631651693480-97f1132e333d", "Forms and a pen on a wooden table"),
      photo("1565688534245-05d6b5be184a", "Reviewers going through papers at a desk"),
      photo("1659355894000-b8617fc7cf8d", "Officer checking details on a clipboard"),
      photo("1521791136064-7986c2920216", "Handshake"),
      photo("1653539465770-2d7120d830bb", "Students with backpacks walking into campus"),
    ],
  },
  "campus-connect": {
    banner: photo("1680084521816-cc1ad0433ceb", "College campus building in India"),
    overview: photo("pexels-15598638", "Two students looking at a laptop on a bench"),
    benefits: photo("1719159381981-1327b22aff9b", "Students in a college computer lab in India"),
    form: photo("1604177091072-b7b677a077f6", "Smiling student with a laptop on campus steps"),
    // One per group, in the order of campusAudience (src/lib/campus.ts).
    audience: [
      photo("pexels-14509186", "Graduate smiling in a cap and gown"),
      photo("pexels-40350770", "Three college friends on campus in Kharagpur"),
      photo("pexels-7616706", "Student with a backpack and books outdoors"),
      photo("pexels-16461275", "Young woman reading in a library in India"),
      photo("pexels-39859200", "Young man in a formal shirt and tie"),
    ],
    // One per step, in the order of campusProcess (src/lib/campus.ts).
    steps: [
      photo("1672249720268-095a577bab89", "Young woman registering on a laptop"),
      photo("1586281380349-632531db7ed4", "Resume on a clipboard beside a laptop"),
      photo("1558023608-bbcc13ffdc24", "Group of college friends smiling"),
      photo("1686771416317-b964cc4e0002", "Candidate in a face-to-face interview"),
      photo("pexels-7580992", "Young professional at a new office desk"),
    ],
  },
  "channel-partner": {
    banner: photo("pexels-4308094", "Two partners smiling as they work together"),
    overview: photo("pexels-7580936", "Counsellor at an office desk"),
    benefits: photo("pexels-6534318", "Wooden savings box on a spread of Indian rupee coins"),
    form: photo("pexels-7580637", "Two smiling professionals with documents in an office"),
    // One per step, in the order of partnerSteps (src/lib/partner.ts).
    steps: [
      photo("1743865318581-2e0e59e7292e", "Woman registering on a laptop at home"),
      photo("1551731409-43eb3e517a1a", "Trainer speaking to a group with a microphone"),
      photo("1682962232755-f1d051ddb638", "Group of students in Delhi laughing around a table"),
      photo("1653503425441-9d975e51ce91", "Two people discussing course options beside a laptop"),
      photo("1729077548491-0df37e844eb2", "Hand holding a fan of Indian rupee notes"),
    ],
  },
  "csr-activities": {
    banner: photo("1735966329265-6b57ed8dd2ef", "Smiling schoolchildren in a rural community"),
    education: photo("pexels-18012456", "Indian schoolchildren listening in class"),
    skilling: photo("1616674202799-054e7c831378", "Women learning tailoring at sewing machines in Faridabad"),
    employability: photo("1741275273537-e172e1411b3a", "Young woman at work on a factory machine"),
    form: photo("1524069290683-0457abfe42c3", "Smiling schoolchildren waving at the camera"),
  },
  "talent-hiring-solutions": {
    banner: photo("1577962917302-cd874c4e31d2-crop", "Team applauding a colleague in an office meeting in Noida"),
    overview: photo("pexels-7580705", "Two professionals working at their desks"),
    benefits: photo("1781246081182-b8e658662ebd-crop", "Colleagues discussing work around an office table"),
    hire: photo("1762341116897-921e2a52f7ff", "Recruiter at an office desk with a laptop and files"),
    apply: photo("1589386417686-0d34b5903d23", "Smiling young job seeker in a suit"),
    // One per service, in the order of talentServices (src/lib/talent.ts).
    services: [
      photo("1686771416282-3888ddaf249b", "Handshake across a desk after a job interview"),
      photo("1642522029691-029b5a432954", "Finance professional going through paperwork with a client"),
      photo("pexels-31212954", "Worker at a sewing machine in an Indian textile factory"),
      photo("pexels-39006530", "Indian college students gathered under a tree on campus"),
      photo("1626266061368-46a8f578ddd6", "Hands working out figures on a calculator"),
      photo("pexels-11091214", "Food delivery partner beside a motorcycle on an Indian street"),
    ],
  },
};
