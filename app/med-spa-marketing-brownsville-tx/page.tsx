import TexasMedspaCityPage, { texasCityMetadata } from "@/components/TexasMedspaCityPage";
import { texasCity } from "@/lib/texasMedspa";

const city = texasCity("brownsville");

export const metadata = texasCityMetadata(city);

export default function MedSpaMarketingBrownsvillePage() {
  return <TexasMedspaCityPage city={city} />;
}
