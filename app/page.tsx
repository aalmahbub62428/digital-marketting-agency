import { getContent } from "@/lib/content";
import Hero from "@/components/Hero";
import HomeSections from "@/components/Home";

export const dynamic = "force-dynamic";
export default async function Page() {
  const data = await getContent();
  return <><Hero data={data} /><HomeSections data={data} /></>;
}
