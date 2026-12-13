import type { Metadata } from "next";
import { CategoryListing, categoryMetadata, categoryStaticParams } from "@/components/ProgramListing";

export function generateStaticParams() {
  return categoryStaticParams();
}

export async function generateMetadata({ params }: PageProps<"/wilp-program/[category]">): Promise<Metadata> {
  return categoryMetadata((await params).category);
}

export default async function WilpCategoryPage({ params }: PageProps<"/wilp-program/[category]">) {
  return <CategoryListing slug={(await params).category} />;
}
