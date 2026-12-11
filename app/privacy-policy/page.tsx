import { LegalPage, legalMetadata, legalViewport } from "../../components/LegalPage";
import { privacyPolicy } from "../../lib/legal";

export const metadata = legalMetadata(privacyPolicy);
export const viewport = legalViewport;

export default function PrivacyPolicyPage() {
  return <LegalPage {...privacyPolicy} />;
}
