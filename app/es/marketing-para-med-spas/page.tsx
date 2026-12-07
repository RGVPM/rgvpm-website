import BilingualMedspaPage, { bilingualMetadata } from "@/components/BilingualMedspaPage";
import { BILINGUAL_ES } from "@/lib/bilingualMedspa";

export const metadata = bilingualMetadata(BILINGUAL_ES);

export default function Page() {
  return <BilingualMedspaPage copy={BILINGUAL_ES} />;
}
