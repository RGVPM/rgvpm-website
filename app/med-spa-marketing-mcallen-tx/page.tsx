import TexasMedspaCityPage, { texasCityMetadata } from "@/components/TexasMedspaCityPage";
import { texasCity } from "@/lib/texasMedspa";

const city = texasCity("mcallen");

export const metadata = texasCityMetadata(city);

export default function MedSpaMarketingMcallenPage() {
  return <TexasMedspaCityPage city={city} />;
}
