import type { MetadataRoute } from "next";
import { categoryPath, coursePath, getCategories, getCourses, wilp } from "@/lib/content";
import { blog, getPosts, postPath } from "@/lib/blog";
import { legalPages, morePages } from "@/lib/pages";
import { absoluteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: absoluteUrl("/"), changeFrequency: "weekly", priority: 1 },
    { url: absoluteUrl(wilp.path), changeFrequency: "weekly", priority: 0.9 },
    ...Object.values(morePages).map((p) => ({
      url: absoluteUrl(p.path),
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    { url: absoluteUrl(blog.path), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/about"), changeFrequency: "monthly", priority: 0.6 },
    { url: absoluteUrl("/contact"), changeFrequency: "yearly", priority: 0.5 },
    ...Object.values(legalPages).map((p) => ({
      url: absoluteUrl(p.path),
      lastModified: p.updated,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];

  const categories = getCategories()
    .filter((c) => getCourses(c.slug).length > 1)
    .map((c) => ({ url: absoluteUrl(categoryPath(c)), changeFrequency: "monthly" as const, priority: 0.8 }));

  const courses = getCourses().map((c) => ({
    url: absoluteUrl(coursePath(c)),
    lastModified: c.updated,
    changeFrequency: "monthly" as const,
    priority: 0.8,
  }));

  const posts = getPosts().map((p) => ({
    url: absoluteUrl(postPath(p)),
    lastModified: p.date,
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [...pages, ...categories, ...courses, ...posts];
}
