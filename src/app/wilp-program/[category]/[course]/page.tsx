import type { Metadata } from "next";
import { CourseDetail, courseMetadata, courseStaticParams } from "@/components/ProgramDetail";

export function generateStaticParams() {
  return courseStaticParams();
}

export async function generateMetadata({ params }: PageProps<"/wilp-program/[category]/[course]">): Promise<Metadata> {
  const { category, course } = await params;
  return courseMetadata(category, course);
}

export default async function WilpCoursePage({ params }: PageProps<"/wilp-program/[category]/[course]">) {
  const { category, course } = await params;
  return <CourseDetail category={category} slug={course} />;
}
