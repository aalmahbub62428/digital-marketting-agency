import { getContent, pageMetadata, pageOf } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { IndustryGrid } from "@/components/SectionsD";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "industries"); }

export default async function Page() {
  const d = await getContent();
  const p = pageOf(d, "industries");
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "Industries" }]} />
      <section className="block"><IndustryGrid items={d.industries} /></section>
      <CtaBand data={d} />
    </>
  );
}
