import type { Metadata } from "next";
import { morePages } from "@/lib/pages";

type Key = keyof typeof morePages;

export function infoMetadata(key: Key): Metadata {
  const p = morePages[key];
  return {
    title: p.label,
    description: p.intro,
    alternates: { canonical: p.path },
    openGraph: { url: p.path, title: p.title, description: p.intro },
  };
}
