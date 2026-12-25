// Stock photos, saved locally in
// /public/photos so they load fast and never time out: files named pexels-<id>.jpg are from Pexels
// (https://www.pexels.com/photo/<id>/, free licence: https://www.pexels.com/license/), the rest from Unsplash
// (https://unsplash.com/license). People shown should be Indian. To use your own photo, drop it in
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
  about: images.why,
  contact: images.heroSecondary,
  blogs: images.classroom,
  wilp: images.classroom,
} as const;

const photo = (id: string, alt: string) => ({ src: u(id), alt });

// Photos for Job + Diploma course pages, keyed by "category/course" like diplomaDocs (jobDiploma.ts).
type Photo = { src: string; alt: string };
export const diplomaImages: Record<string, { hero: Photo; training: Photo[]; jobs: Photo }> = {
  "polytechnic/diploma-in-electrical-engineering": {
    hero: photo("pexels-36892097", "Technician repairing a streetlight on a pole in India"),
    training: [
      photo("pexels-35872217", "Trainee technician repairing electronics at a workbench"),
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
  sectors: photo("1735966329265-6b57ed8dd2ef", "Smiling schoolchildren in a rural community"),
};

// Photos for the "More" pages, one per section, chosen to match each section's text.
export const moreImages = {
  "scholarship-program": {
    banner: photo("pexels-16504590", "Student reading in a Delhi library"),
    overview: photo("pexels-4307970", "Young Indian woman studying on a laptop at home"),
    mba: photo("pexels-40719520", "Indian business team in a conference room"),
    msw: photo("1609252509229-364936a1d1a2", "Village women sitting in a circle for a community group meeting"),
    studyWork: photo("1499951360447-b19be8fe80f5", "Work-from-home desk with a laptop and monitor"),
    benefits: photo("pexels-4308100", "Two people going over notes beside a laptop"),
    form: photo("pexels-16504591", "Student reading a book between library shelves"),
    // One per step, in the order of scholarshipProcess (src/lib/scholarship.ts).
    steps: [
      photo("pexels-8837758", "Young woman applying online on a laptop"),
      photo("1565688534245-05d6b5be184a", "Documents being handed over across a desk"),
      photo("pexels-7580938", "Reviewer going through papers at a desk"),
      photo("pexels-7580706", "Two people talking at an office desk"),
      photo("1521791136064-7986c2920216", "Handshake"),
      photo("pexels-4622108", "College students studying together on campus"),
    ],
  },
  "campus-connect": {
    banner: images.campus,
    overview: photo("pexels-15598638", "Two students looking at a laptop on a bench"),
    benefits: photo("pexels-41816745", "Students in a lecture hall at an Indian college"),
    form: photo("pexels-15598638", "Two students looking at a laptop on a bench"),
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
      photo("pexels-4307817", "Young man registering on a laptop"),
      photo("1586281380349-632531db7ed4", "Resume on a clipboard beside a laptop"),
      photo("pexels-39006532", "College students gathered on campus"),
      photo("1573497620053-ea5300f94f21", "Candidate in a face-to-face interview"),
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
      photo("pexels-4307970", "Woman registering on a laptop at home"),
      photo("pexels-31786661", "Two professionals going through training on a laptop"),
      photo("pexels-15598638", "Two students looking at course details on a laptop"),
      photo("pexels-4308105", "Counsellor and student talking over notes"),
      photo("pexels-14907338", "Indian rupee notes and coins"),
    ],
  },
  "csr-activities": {
    banner: photo("1735966329265-6b57ed8dd2ef", "Smiling schoolchildren in a rural community"),
    education: photo("pexels-18012456", "Indian schoolchildren listening in class"),
    skilling: photo("1504917595217-d4dc5ebe6122", "Trainee welding in a vocational workshop"),
    employability: photo("1586281380349-632531db7ed4", "Resume on a clipboard beside a laptop"),
    form: photo("1735966329265-6b57ed8dd2ef", "Smiling schoolchildren in a rural community"),
  },
  "talent-hiring-solutions": {
    banner: photo("pexels-40719519", "Indian team in a conference room after a successful meeting"),
    overview: photo("pexels-7580705", "Two professionals working at their desks"),
    benefits: photo("pexels-7580821", "Confident business professional with arms crossed"),
    hire: photo("pexels-4308091", "Two Indian colleagues smiling as they work on a laptop"),
    apply: photo("pexels-8837758", "Young professional talking on the phone beside a laptop"),
    // One per service, in the order of talentServices (src/lib/talent.ts).
    services: [
      photo("pexels-7984730", "Professional on a phone call in an office"),
      photo("pexels-14907338", "Indian rupee notes and coins"),
      photo("pexels-31212954", "Worker at a sewing machine in an Indian textile factory"),
      photo("pexels-39006530", "Indian college students gathered under a tree on campus"),
      photo("pexels-7580938", "Payroll professional going through documents at a desk"),
      photo("pexels-11091214", "Food delivery partner beside a motorcycle on an Indian street"),
    ],
  },
};
