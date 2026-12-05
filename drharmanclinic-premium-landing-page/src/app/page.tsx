import SiteClient from "@/components/SiteClient";
import { getRequestLang } from "@/lib/server-lang";

export default async function Home() {
  const lang = await getRequestLang();
  return <SiteClient initialLang={lang} />;
}
