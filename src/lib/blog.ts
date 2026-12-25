// SAMPLE blog posts — replace with real ones (or a CMS) later. Pages only use the helpers below.
//
// Every post has three parts:
//   • text    — `body` paragraphs
//   • photos  — `gallery`: drop images in /public/photos and list them here
//               (the cover photo comes from `blogImages` in lib/images.ts)
//   • video   — `video.url`: a YouTube link (watch / youtu.be / shorts) or a file in /public/videos like
//               "/videos/event.mp4" (+ optional `poster` image). Leave `url` empty to show a "video coming soon" card.

export type Photo = { src: string; alt: string; caption?: string };

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  author: string;
  body: string[]; // paragraphs
  gallery: Photo[];
  video: { title: string; url?: string; poster?: string };
};

const photo = (id: string, alt: string, caption: string): Photo => ({ src: `/photos/${id}.jpg`, alt, caption });
// Self-hosted video + poster frame in /public/videos.
const localVideo = (slug: string, title: string) => ({ title, url: `/videos/${slug}.mp4`, poster: `/videos/${slug}.jpg` });

const posts: Post[] = [
  {
    slug: "what-is-wilp",
    title: "What is a Work Integrated Learning Programme (WILP)?",
    excerpt: "How WILP lets you earn a recognised qualification without leaving your job.",
    date: "2026-11-20",
    author: "MySkillsVersity Team",
    body: [
      "A Work Integrated Learning Programme (WILP) is designed for working professionals who want to earn a recognised qualification while continuing their jobs.",
      "Instead of separating study from work, WILP connects the two: what you learn in class is applied at your workplace, and your work experience becomes part of your learning.",
      "Classes are planned around working hours — typically on weekends or online — so you keep earning while you study. Assignments and projects are often built around real problems from your own job.",
      "WILP programmes are available at diploma, undergraduate and postgraduate level — from Polytechnic and B-Tech to BBA, MBA and MSW. Talk to our counsellors to find the programme that fits your experience and goals.",
    ],
    gallery: [
      photo("pexels-41816745", "Students attending a lecture at an Indian college", "Weekend classes"),
      photo("pexels-40719519", "Indian team in a conference room after a successful meeting", "Workplace projects"),
      photo("pexels-4307817", "Working professional studying online on a laptop", "Online learning"),
    ],
    video: localVideo("what-is-wilp", "WILP explained: learn while you work"),
  },
  {
    slug: "b-tech-for-working-professionals",
    title: "B-Tech for working professionals: is it right for you?",
    excerpt: "Who should consider a work-integrated B-Tech, and what to expect.",
    date: "2026-11-05",
    author: "MySkillsVersity Team",
    body: [
      "Diploma holders working in engineering roles often hit a ceiling without a degree. A work-integrated B-Tech helps you move into higher roles without a career break.",
      "Classes are scheduled around your working hours, and projects are built around real problems from your workplace — so your degree adds value to your current job from day one.",
      "It suits technicians, supervisors and junior engineers in manufacturing, construction, electrical, electronics and IT who want a degree to grow into design, planning or management roles.",
      "Before you apply, check the eligibility for your branch, the programme duration and the study schedule. Our counsellors can walk you through each option.",
    ],
    gallery: [
      photo("pexels-37371667", "Young engineer adjusting equipment in a laboratory in India", "Hands-on lab work"),
      photo("pexels-35872217", "Technician repairing electronics in a New Delhi workshop", "Real-world projects"),
      photo("pexels-4622108", "Indian college students studying with a laptop on the campus lawn", "Learning together"),
    ],
    video: localVideo("b-tech-for-working-professionals", "A day in the life of a working B-Tech student"),
  },
  {
    slug: "choosing-between-bba-and-mba",
    title: "Choosing between a BBA and an MBA",
    excerpt: "A quick guide to picking the right management programme for your career stage.",
    date: "2026-10-18",
    author: "MySkillsVersity Team",
    body: [
      "A BBA is an undergraduate degree that builds business fundamentals; an MBA is a postgraduate programme for those ready for management and leadership roles.",
      "If you have completed Class 12 and are early in your career, a BBA is the natural first step. It covers marketing, finance, accounting, HR and operations.",
      "Graduates with work experience should consider an MBA. It goes deeper into strategy, leadership and decision-making, and the work-integrated format lets you apply it at your job straight away.",
      "Not sure which fits you? Share your qualification and experience with us and we'll help you choose.",
    ],
    gallery: [
      photo("1460925895917-afdab827c52f", "Business analytics dashboard on a laptop", "Business analytics"),
      photo("pexels-40719520", "Indian business team in a conference room", "Strategy sessions"),
      photo("pexels-4308105", "Two Indian colleagues talking over work on a laptop", "Teamwork"),
    ],
    video: localVideo("choosing-between-bba-and-mba", "BBA or MBA? Choose the right programme"),
  },
];

export const blog = {
  path: "/blogs",
  label: "Blogs",
  title: "Blogs",
  intro: "Stories, photos and videos on work-integrated learning and career growth.",
} as const;

export function getPosts() {
  return [...posts].sort((a, b) => b.date.localeCompare(a.date));
}

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function postPath(p: Pick<Post, "slug">) {
  return `${blog.path}/${p.slug}`;
}

/** Returns a YouTube embed URL for a YouTube link, or null for anything else (e.g. an .mp4 file). */
export function youtubeEmbedUrl(url: string) {
  const m = url.match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/)|youtu\.be\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}

export function formatDate(iso: string) {
  return new Intl.DateTimeFormat("en-IN", { dateStyle: "medium" }).format(new Date(iso));
}
