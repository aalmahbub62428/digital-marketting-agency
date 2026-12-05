import { getContent, pageMetadata, pageOf, sectionOf } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { CaseGrid } from "@/components/SectionsB";
import { Stats, Logos } from "@/components/SectionsA";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "case-studies"); }

export default async function Page() {
  const d = await getContent();
  const p = pageOf(d, "case-studies");
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "Case studies" }]} />
      <section className="block"><CaseGrid items={d.cases} /></section>
      <Stats data={d} meta={sectionOf(d, "stats")} />
      <Logos data={d} meta={sectionOf(d, "logos")} />
      <CtaBand data={d} />
    </>
  );
}
