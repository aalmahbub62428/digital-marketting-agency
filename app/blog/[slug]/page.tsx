import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Article, Block } from "@/components/Detail";
import { PostGrid } from "@/components/SectionsC";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const p = d.posts.find((x) => x.slug === slug);
  return p ? { title: `${p.title} | ${d.settings.brand_name}`, description: p.excerpt } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const p = d.posts.find((x) => x.slug === slug);
  if (!p) notFound();
  const more = d.posts.filter((x) => x.slug !== p.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow={`${p.category}${p.published ? ` · ${p.published}` : ""}`} title={p.title} subtitle={p.excerpt} crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: p.category }]} />
      <section className="block"><Article text={p.body} /></section>
      <Block title="Keep reading" tone="soft"><PostGrid items={more} /></Block>
      <CtaBand data={d} />
    </>
  );
}
