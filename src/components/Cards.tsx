import Image from "next/image";
import Link from "next/link";
import { coursePath, type Course } from "@/lib/content";
import { formatDate, postPath, type Post } from "@/lib/blog";
import { blogImages, images } from "@/lib/images";
import { Icon, icons } from "./Icon";

export function CourseCard({ course }: { course: Course }) {
  return (
    <article className="card group flex flex-col">
      <div className="flex items-center justify-between gap-2 text-xs font-semibold">
        <span className="rounded-full bg-primary-50 px-3 py-1 text-primary-700 ring-1 ring-primary-100">{course.level}</span>
        <span className="flex items-center gap-1.5 text-slate-500">
          <Icon path={icons.monitor} className="size-3.5" />
          {course.mode}
        </span>
      </div>
      <h3 className="mt-5 text-lg leading-snug font-bold text-secondary transition group-hover:text-primary-600">
        <Link href={coursePath(course)} className="after:absolute after:inset-0">
          {course.title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{course.summary}</p>
      {course.fee && (
        <p className="mt-4 text-sm">
          <span className="font-bold text-secondary">{course.fee.replace(" per year", "")}</span>
          <span className="text-slate-500"> / year · paid monthly from salary</span>
        </p>
      )}
      <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4 text-sm">
        <span className="flex items-center gap-1.5 text-slate-500">
          <Icon path={icons.clock} className="size-4" />
          {course.duration}
        </span>
        <span className="flex items-center gap-2 font-semibold text-primary-600">
          Details
          <span className="grid size-7 place-items-center rounded-full bg-primary-50 transition duration-300 group-hover:translate-x-1 group-hover:bg-primary-600 group-hover:text-white">
            →
          </span>
        </span>
      </div>
    </article>
  );
}

export function PostCard({ post, featured = false }: { post: Post; featured?: boolean }) {
  const img = blogImages[post.slug] ?? images.classroom;
  return (
    <article className={`card group flex overflow-hidden p-0 ${featured ? "flex-col md:col-span-full md:flex-row" : "flex-col"}`}>
      <div className={`relative overflow-hidden ${featured ? "aspect-[16/10] md:aspect-auto md:w-1/2" : "aspect-[16/10]"}`}>
        <Image
          src={img.src}
          alt={img.alt}
          fill
          sizes={featured ? "(min-width: 768px) 40rem, 100vw" : "(min-width: 768px) 26rem, 100vw"}
          className="object-cover transition duration-700 group-hover:scale-110"
        />
        {featured && (
          <span className="absolute top-4 left-4 rounded-full bg-primary-600 px-3 py-1 text-xs font-semibold text-white shadow-lg">
            Latest
          </span>
        )}
      </div>
      <div className={`flex flex-1 flex-col ${featured ? "p-6 md:p-10" : "p-6"}`}>
        <p className="flex items-center gap-2 text-xs font-medium text-slate-500">
          <Icon path={icons.calendar} className="size-3.5" />
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span aria-hidden="true">·</span>
          {post.author}
        </p>
        <h3 className={`mt-3 font-bold text-secondary transition group-hover:text-primary-600 ${featured ? "text-2xl sm:text-3xl" : "text-lg"}`}>
          <Link href={postPath(post)} className="after:absolute after:inset-0">
            {post.title}
          </Link>
        </h3>
        <p className={`mt-3 flex-1 text-slate-600 ${featured ? "text-base leading-7" : "text-sm leading-6"}`}>{post.excerpt}</p>
        <span className="mt-6 flex items-center gap-2 text-sm font-semibold text-primary-600">
          Read article
          <span className="grid size-7 place-items-center rounded-full bg-primary-50 transition duration-300 group-hover:translate-x-1 group-hover:bg-primary-600 group-hover:text-white">
            →
          </span>
        </span>
      </div>
    </article>
  );
}
