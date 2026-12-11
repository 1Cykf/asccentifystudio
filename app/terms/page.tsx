import { LegalPage, legalMetadata } from "../../components/LegalPage";
import { termsAndConditions } from "../../lib/legal";

export const metadata = legalMetadata(termsAndConditions);

export default function TermsPage() {
  return <LegalPage {...termsAndConditions} />;
}
