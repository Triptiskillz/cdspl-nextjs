import type { Metadata } from "next";
import { PostCard } from "@/components/Cards";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { blog, getPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: blog.title,
  description: blog.intro,
  alternates: { canonical: blog.path },
  openGraph: { url: blog.path },
};

export default function BlogsPage() {
  const posts = getPosts();
  return (
    <>
      <PageHero
        crumbs={[{ href: blog.path, label: blog.label }]}
        eyebrow="Resources"
        title={
          <>
            Stories, Photos &amp; <span className="text-gradient">Videos</span>
          </>
        }
        intro={blog.intro}
      />
      <section className="section pt-10 sm:pt-14">
        <div className="container-page grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
      <CtaBand showPartners={false} />
    </>
  );
}
