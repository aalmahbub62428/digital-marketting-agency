import { getContent, pageMetadata, pageOf } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Block } from "@/components/Detail";
import { FaqList } from "@/components/SectionsC";
import { PricingTable } from "@/components/SectionsD";
import { Planner } from "@/components/SectionsB";
import { sectionOf } from "@/lib/content";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "pricing"); }

export default async function Page() {
  const d = await getContent();
  const p = pageOf(d, "pricing");
  const faq = d.faqs.filter((f) => f.topic === "Pricing");
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "Pricing" }]} />
      <section className="block"><PricingTable data={d} /></section>
      <Planner data={d} meta={sectionOf(d, "channels")} />
      {faq.length > 0 && <Block title="Pricing questions" tone="soft"><div className="narrow"><FaqList items={faq} /></div></Block>}
      <CtaBand data={d} />
    </>
  );
}
