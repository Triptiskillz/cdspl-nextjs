// Site navigation — header, mobile menu and footer all read from here.
import { blog } from "./blog";
import {
  categoryPath,
  coursePath,
  getCategories,
  getCourses,
  wilp,
} from "./content";
import { categoryImages } from "./images";
import { legalPages, morePages } from "./pages";

export type NavLink = {
  href: string;
  label: string;
  description?: string;
  icon?: string;
};
export type NavCourse = {
  href: string;
  label: string;
  duration: string;
  mode: string;
  eligibility: string;
  fee?: string;
};
export type NavGroup = NavLink & {
  children?: NavLink[];
  image?: { src: string; alt: string };
  count?: number;
  /** Course cards shown in the desktop mega menu when this category is hovered. */
  courses?: NavCourse[];
};
export type NavItem = NavLink & { children?: NavGroup[]; mega?: boolean };

// The menu lists every category, including ones with admissions closed (e.g. Other Courses):
// those link through to their "Admissions closed" pages.
const wilpGroups: NavGroup[] = getCategories({ includeClosed: true }).map((c) => {
  const courses = getCourses(c.slug, { includeClosed: true });
  const base = {
    label: c.title,
    description: c.description,
    image: categoryImages[c.slug],
    count: courses.length,
    courses: courses.map((course) => ({
      href: coursePath(course),
      label: course.title,
      duration: course.duration,
      mode: course.mode,
      eligibility: course.eligibility,
      fee: course.fee,
    })),
  };
  // Single-course categories (e.g. MSW) link straight to the course.
  if (courses.length === 1) return { ...base, href: coursePath(courses[0]) };
  return {
    ...base,
    href: categoryPath(c),
    children: courses.map((course) => ({
      href: coursePath(course),
      label: course.title,
    })),
  };
});

// SVG path data (24×24, stroke) for the "More" menu.
const moreIcons: Record<keyof typeof morePages, string> = {
  "talent-hiring-solutions":
    "M20 7H4a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2ZM16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2",
  "campus-connect":
    "M22 10 12 5 2 10l10 5 10-5ZM6 12v5c0 1.7 2.7 3 6 3s6-1.3 6-3v-5",
  "channel-partner":
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8",
  "scholarship-program":
    "M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12ZM8.2 13.9 7 22l5-3 5 3-1.2-8.1",
  "csr-activities":
    "M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8Z",
};

// "More" dropdown order: as listed in pages.ts.
const moreOrder = Object.keys(morePages) as (keyof typeof morePages)[];

export const mainNav: NavItem[] = [
  { href: "/", label: "Home" },
  { href: wilp.path, label: wilp.label, mega: true, children: wilpGroups },
  {
    href: morePages["talent-hiring-solutions"].path,
    label: "More",
    children: moreOrder.map((k) => ({
      href: morePages[k].path,
      label: morePages[k].label,
      description: morePages[k].eyebrow,
      icon: moreIcons[k],
    })),
  },
  { href: blog.path, label: blog.label },
  { href: "/contact", label: "Contact us" },
];

export const legalNav: NavLink[] = Object.values(legalPages).map((p) => ({
  href: p.path,
  label: p.label,
}));
