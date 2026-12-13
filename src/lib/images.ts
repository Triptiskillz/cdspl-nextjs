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
  "talent-hiring-solutions": images.employer,
  "campus-connect": images.campus,
  "channel-partner": { src: u("1556761175-b413da4baf72"), alt: "Partners discussing a plan in an office" },
  "scholarship-program": images.cta,
  "csr-activities": { src: u("1488521787991-ed7bbaae773c"), alt: "Smiling children in a community" },
} as const;
