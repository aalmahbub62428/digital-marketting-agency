import { getContent, pageMetadata, pageOf } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Block } from "@/components/Detail";
import { FaqList } from "@/components/SectionsC";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "faq"); }

export default async function Page() {
  const d = await getContent();
  const p = pageOf(d, "faq");
  const topics = Array.from(new Set(d.faqs.map((f) => f.topic)));
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "FAQ" }]} />
      {topics.map((t, i) => (
        <Block key={t} title={t === "General" ? "About working with us" : `${t} questions`} tone={i % 2 ? "soft" : ""}>
          <div className="narrow"><FaqList items={d.faqs.filter((f) => f.topic === t)} /></div>
        </Block>
      ))}
      <CtaBand data={d} />
    </>
  );
}
