import { getContent, pageMetadata, pageOf } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { PostGrid } from "@/components/SectionsC";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "blog"); }

export default async function Page() {
  const d = await getContent();
  const p = pageOf(d, "blog");
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
      <section className="block"><PostGrid items={d.posts} /></section>
      <CtaBand data={d} />
    </>
  );
}
