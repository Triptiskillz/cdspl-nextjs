import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata("terms-and-conditions");

export default function TermsPage() {
  return <LegalPage page="terms-and-conditions" />;
}
