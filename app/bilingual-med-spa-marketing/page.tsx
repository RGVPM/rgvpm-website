import BilingualMedspaPage, { bilingualMetadata } from "@/components/BilingualMedspaPage";
import { BILINGUAL_EN } from "@/lib/bilingualMedspa";

export const metadata = bilingualMetadata(BILINGUAL_EN);

export default function Page() {
  return <BilingualMedspaPage copy={BILINGUAL_EN} />;
}
