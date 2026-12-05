import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Block, CheckList, Prose, ResultList } from "@/components/Detail";
import { CaseGrid } from "@/components/SectionsB";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const c = d.cases.find((x) => x.slug === slug);
  return c ? { title: `${c.title} | ${d.settings.brand_name}`, description: c.summary } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const c = d.cases.find((x) => x.slug === slug);
  if (!c) notFound();
  const more = d.cases.filter((x) => x.slug !== c.slug).slice(0, 2);
  return (
    <>
      <PageHero eyebrow={`${c.client} · ${c.industry}`} title={c.title} subtitle={c.summary} crumbs={[{ label: "Home", href: "/" }, { label: "Case studies", href: "/case-studies" }, { label: c.client }]}>
        <Link className="btn yellow" href="/contact">Get results like this</Link>
      </PageHero>
      <Block title="The results" tone="soft"><ResultList text={c.results} /></Block>
      <section className="block split even">
        <div><div className="heading"><h2>The challenge</h2></div><Prose text={c.challenge} /></div>
        <div><div className="heading"><h2>What we did</h2></div><CheckList text={c.approach} /></div>
      </section>
      <Block title="More stories" tone="soft"><CaseGrid items={more} /></Block>
      <CtaBand data={d} />
    </>
  );
}
