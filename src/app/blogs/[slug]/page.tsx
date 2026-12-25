import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PostCard } from "@/components/Cards";
import { CtaBand } from "@/components/CtaBand";
import { Icon, icons } from "@/components/Icon";
import { JsonLd } from "@/components/JsonLd";
import { HeroChip, PageHero } from "@/components/PageHero";
import { blog, formatDate, getPost, getPosts, postPath, youtubeEmbedUrl } from "@/lib/blog";
import { blogImages, images } from "@/lib/images";
import { absoluteUrl, siteConfig } from "@/lib/site";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/blogs/[slug]">): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.excerpt,
    alternates: { canonical: postPath(p) },
    openGraph: { type: "article", url: postPath(p), title: p.title, description: p.excerpt, publishedTime: p.date },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blogs/[slug]">) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  const img = blogImages[p.slug] ?? images.classroom;
  const embed = p.video.url ? youtubeEmbedUrl(p.video.url) : null;
  const more = getPosts()
    .filter((x) => x.slug !== p.slug)
    .slice(0, 3);

  return (
    <>
      <PageHero
        crumbs={[
          { href: blog.path, label: blog.label },
          { href: postPath(p), label: p.title },
        ]}
        eyebrow="Article"
        title={p.title}
        intro={p.excerpt}
      >
        <HeroChip>
          <Icon path={icons.calendar} className="size-4 text-primary-600" />
          <time dateTime={p.date}>{formatDate(p.date)}</time>
        </HeroChip>
        <HeroChip>
          <Icon path={icons.users} className="size-4 text-primary-600" />
          {p.author}
        </HeroChip>
      </PageHero>

      <article className="container-page after-hero max-w-3xl pb-16">
        <div className="reveal relative aspect-[16/9] overflow-hidden rounded-3xl shadow-2xl shadow-primary-900/15">
          <Image src={img.src} alt={img.alt} fill priority sizes="48rem" className="object-cover" />
        </div>
        <div className="mt-10 space-y-6 text-lg leading-8 text-slate-700">
          {p.body.map((para, i) => (
            <p key={para} className={i === 0 ? "text-xl leading-9 font-medium text-secondary first-letter:float-left first-letter:mr-3 first-letter:text-6xl first-letter:leading-none first-letter:font-extrabold first-letter:text-primary-600" : ""}>
              {para}
            </p>
          ))}
        </div>

        <section className="mt-14" aria-labelledby="post-photos">
          <h2 id="post-photos" className="text-2xl font-bold text-secondary">
            Photo <span className="text-gradient">gallery</span>
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {p.gallery.map((ph, i) => (
              <figure
                key={ph.src}
                className={`reveal group relative overflow-hidden rounded-2xl shadow-lg shadow-slate-900/10 ${
                  i === 0 && p.gallery.length % 2 === 1 ? "aspect-[16/9] sm:col-span-2" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={ph.src}
                  alt={ph.alt}
                  fill
                  sizes={i === 0 && p.gallery.length % 2 === 1 ? "48rem" : "(min-width: 640px) 24rem, 100vw"}
                  className="object-cover transition duration-700 group-hover:scale-105"
                />
                {ph.caption && (
                  <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-4 pt-10 pb-3 text-sm font-medium text-white">
                    {ph.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-14" aria-labelledby="post-video">
          <h2 id="post-video" className="text-2xl font-bold text-secondary">
            Watch the <span className="text-gradient">video</span>
          </h2>
          <div className="reveal relative mt-5 aspect-video overflow-hidden rounded-3xl bg-secondary shadow-2xl shadow-primary-900/15">
            {embed ? (
              <iframe
                src={embed}
                title={p.video.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 size-full border-0"
              />
            ) : p.video.url ? (
              <video
                src={p.video.url}
                controls
                playsInline
                preload="none"
                poster={p.video.poster ?? img.src}
                aria-label={p.video.title}
                className="absolute inset-0 size-full object-cover"
              />
            ) : (
              <>
                <Image src={img.src} alt="" fill sizes="48rem" className="object-cover opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 grid place-items-center p-6 text-center text-white">
                  <div>
                    <span className="mx-auto grid size-16 place-items-center rounded-full bg-primary-600 shadow-xl ring-4 ring-white/30">
                      <svg viewBox="0 0 24 24" className="ml-1 size-7" fill="currentColor" aria-hidden="true">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                    <p className="mt-4 text-lg font-semibold">{p.video.title}</p>
                    <p className="mt-1 text-sm text-white/70">Video coming soon</p>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        <div className="mt-12 flex flex-col gap-3 border-t border-slate-200 pt-8 sm:flex-row">
          <Link href="/wilp-program" className="btn-primary group gap-2">
            Explore WILP programmes <span className="transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
          </Link>
          <Link href={blog.path} className="btn-secondary">
            ← All articles
          </Link>
        </div>
      </article>

      {more.length > 0 && (
        <section className="section bg-slate-50">
          <div className="container-page">
            <h2 className="heading">
              Keep <span className="text-gradient">reading</span>
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {more.map((m) => (
                <PostCard key={m.slug} post={m} />
              ))}
            </div>
          </div>
        </section>
      )}

      <CtaBand className="py-16 sm:py-24" showPartners={false} />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: p.title,
          description: p.excerpt,
          datePublished: p.date,
          image: img.src,
          url: absoluteUrl(postPath(p)),
          author: { "@type": "Organization", name: p.author },
          publisher: { "@type": "Organization", name: siteConfig.name },
        }}
      />
    </>
  );
}
