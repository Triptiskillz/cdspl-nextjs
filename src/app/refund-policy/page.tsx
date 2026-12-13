import { LegalPage, legalMetadata } from "@/components/LegalPage";

export const metadata = legalMetadata("refund-policy");

export default function RefundPolicyPage() {
  return <LegalPage page="refund-policy" />;
}
