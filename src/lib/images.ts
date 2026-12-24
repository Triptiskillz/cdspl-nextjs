// Stock photos from Unsplash (free licence: https://unsplash.com/license), saved locally in
// /public/photos so they load fast and never time out. To use your own photo, drop it in
// /public/photos and change the path here (e.g. src: "/photos/our-campus.jpg").

const u = (id: string) => `/photos/${id}.jpg`;

export const images = {
  hero: { src: u("1522202176988-66273c2fd55f"), alt: "Learners collaborating around a laptop" },
  heroSecondary: { src: u("1531482615713-2afd69097998"), alt: "Working professional studying online" },
  why: { src: u("1552664730-d307ca884978"), alt: "Team discussing a project at a whiteboard" },
  classroom: { src: u("1524178232363-1fb2b075b655"), alt: "Students attending a lecture" },
  employer: { src: u("1521737604893-d14cc237f11d"), alt: "Colleagues working together in an office" },
  cta: { src: u("1523240795612-9a054b0db644"), alt: "Students studying together" },
  campus: { src: u("1541339907198-e08756dedf3f"), alt: "Graduates throwing their caps in the air" },
} as const;

export const blogImages: Record<string, { src: string; alt: string }> = {
  "what-is-wilp": { src: u("1517245386807-bb43f82c33c4"), alt: "Professionals in a training session" },
  "b-tech-for-working-professionals": { src: u("1581091226825-a6a2a5aee158"), alt: "Engineer working with equipment" },
  "choosing-between-bba-and-mba": { src: u("1504384308090-c894fdcc538d"), alt: "Business team meeting" },
};

export const categoryImages: Record<string, { src: string; alt: string }> = {
  polytechnic: { src: u("1581092160562-40aa08e78837"), alt: "Student working on technical drawings" },
  "b-tech": { src: u("1503387762-592deb58ef4e"), alt: "Engineer reviewing blueprints" },
  bba: { src: u("1460925895917-afdab827c52f"), alt: "Business analytics dashboard on a laptop" },
  mba: { src: u("1556761175-b413da4baf72"), alt: "Managers discussing strategy in an office" },
  msw: { src: u("1488521787991-ed7bbaae773c"), alt: "Smiling children in a community" },
  "other-courses": { src: u("1517048676732-d65bc937f952"), alt: "Learners taking notes at a table" },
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
    hero: photo("1621905251189-08b45d6a269e", "Electrician in a hard hat and gloves wiring an electrical unit"),
    training: [
      photo("1581092162384-8987c1d64718", "Operating an industrial automation touchscreen"),
      photo("1565608438257-fac3c27beb36", "Testing a circuit with a digital multimeter"),
    ],
    jobs: photo("1473341304170-971dccb5ac1e", "High-voltage power transmission lines at sunset"),
  },
  "polytechnic/diploma-in-mechanical-engineering": {
    hero: photo("1581091226033-d5c48150dbaa", "Engineers working with a laptop at a vehicle test rig"),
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
    hero: photo("1557804506-669a67965ba0", "Marketing team planning a campaign at a whiteboard"),
    careers: photo("1533750349088-cd871a92f312", "Desk with marketing books and a sheet titled Marketing Strategy"),
  },
  "mba/mba-in-human-resource": {
    hero: photo("1573497620053-ea5300f94f21", "HR professional interviewing a candidate at a table"),
    careers: photo("1565688534245-05d6b5be184a", "Interviewers going through a candidate's documents"),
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
    banner: photo("1571260899304-425eee4c7efc", "Students studying together in a classroom"),
    overview: photo("1588196749597-9ff075ee6b5b", "Online class on a laptop at home"),
    mba: photo("1542744173-8e7e53415bb0", "Business team in a management meeting"),
    msw: photo("1559027615-cd4628902d4a", "Volunteer working with a community group"),
    studyWork: photo("1499951360447-b19be8fe80f5", "Work-from-home desk with a laptop and monitor"),
    benefits: photo("1516321318423-f06f85e504b3", "Mentor guiding a student on a laptop"),
  },
  "campus-connect": {
    banner: images.campus,
    overview: photo("1543269865-cbf427effbad", "Young graduates talking about careers"),
    benefits: photo("1606761568499-6d2451b23c66", "Students in a lecture hall for a campus drive"),
  },
  "channel-partner": {
    banner: photo("1600880292089-90a7e086ee0c", "Partners joining hands as a team"),
    overview: photo("1551836022-d5d88e9218df", "Counsellor talking with a student at a desk"),
    benefits: photo("1579621970563-ebec7560ff3e", "Plant growing from a pile of coins"),
  },
  "csr-activities": {
    banner: photo("1488521787991-ed7bbaae773c", "Smiling children in a community"),
    education: photo("1509062522246-3755977927d7", "Children learning in a classroom"),
    skilling: photo("1504917595217-d4dc5ebe6122", "Trainee welding in a vocational workshop"),
    employability: photo("1586281380349-632531db7ed4", "Resume on a clipboard beside a laptop"),
    benefits: photo("1593113598332-cd288d649433", "Volunteers packing supplies for a community"),
  },
  "talent-hiring-solutions": {
    banner: photo("1600880292203-757bb62b4baf", "Colleagues celebrating a successful hire"),
    overview: photo("1522071820081-009f0129c71c", "Team working together on laptops"),
    benefits: photo("1590650153855-d9e808231d41", "Professional standing in a modern office"),
    // One per service, in the order of talentServices (src/lib/talent.ts).
    services: [
      photo("1521791136064-7986c2920216", "Employer and new hire shaking hands"),
      photo("1601597111158-2fceff292cdc", "Customer using a bank ATM"),
      photo("1519389950473-47ba0277781c", "Contract team working at shared desks"),
      photo("1627556704290-2b1f5853ff78", "Graduates throwing their caps outside a university"),
      photo("1554224155-6726b3ff858f", "Payroll forms and a calculator"),
      photo("1617347454431-f49d7ff5c3b1", "Gig delivery rider on a scooter"),
    ],
  },
};
