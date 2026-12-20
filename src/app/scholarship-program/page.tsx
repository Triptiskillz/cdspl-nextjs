import { infoMetadata } from "@/components/InfoPage";
import { ScholarshipPage } from "@/components/ScholarshipSections";

export const metadata = infoMetadata("scholarship-program");

export default function Page() {
  return <ScholarshipPage />;
}
