import { LegalPage, legalMetadata, legalViewport } from "../../components/LegalPage";
import { termsAndConditions } from "../../lib/legal";

export const metadata = legalMetadata(termsAndConditions);
export const viewport = legalViewport;

export default function TermsPage() {
  return <LegalPage {...termsAndConditions} />;
}
