import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata("privacy-policy");

export default function PrivacyPolicyPage() {
  return <LegalPage page="privacy-policy" />;
}
