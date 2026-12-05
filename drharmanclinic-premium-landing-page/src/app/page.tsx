import { redirect } from "next/navigation";
import { getRequestLang } from "@/lib/server-lang";

/**
 * Fallback when src/proxy.ts is not invoked: `/` never serves duplicate content;
 * it always forwards to the canonical locale URL (`/en`, `/ku` or `/ar`).
 */
export default async function RootPage() {
  const lang = await getRequestLang();
  redirect(`/${lang}`);
}
