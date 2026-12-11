import { LegalPage, legalMetadata } from "../../components/LegalPage";
import { privacyPolicy } from "../../lib/legal";

export const metadata = legalMetadata(privacyPolicy);

export default function PrivacyPolicyPage() {
  return <LegalPage {...privacyPolicy} />;
}
