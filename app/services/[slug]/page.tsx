import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { csv } from "@/lib/utils";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Block, BenefitGrid, ProcessList, Prose, Sidebar } from "@/components/Detail";
import { FaqList } from "@/components/SectionsC";
import { IndustryGrid, ServiceCards } from "@/components/SectionsD";
import { pairs } from "@/lib/utils";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const s = d.services.find((x) => x.slug === slug);
  return s ? { title: `${s.title} | ${d.settings.brand_name}`, description: s.summary } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const s = d.services.find((x) => x.slug === slug);
  if (!s) notFound();
  const related = d.services.filter((x) => x.slug !== s.slug && x.category === s.category).concat(d.services.filter((x) => x.slug !== s.slug && x.category !== s.category)).slice(0, 3);
  const industries = d.industries.filter((i) => csv(i.service_slugs).includes(s.slug)).slice(0, 4);
  const faq = pairs(s.faq).map(([question, answer], i) => ({ id: i, question, answer }));
  return (
    <>
      <PageHero eyebrow={s.category} title={s.title} subtitle={s.tagline} crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: s.title }]}>
        <Link className="btn yellow" href={`/contact?service=${encodeURIComponent(s.title)}`}>Get a proposal</Link>
        <Link className="btn outline" href="/pricing">See pricing</Link>
      </PageHero>
      <section className="block split">
        <div><Prose text={s.overview} /></div>
        <Sidebar title="What is included" text={s.deliverables} price={s.price_from} cta="Ask about this service" href={`/contact?service=${encodeURIComponent(s.title)}`} />
      </section>
      <Block title="What you get" tone="soft"><BenefitGrid text={s.benefits} /></Block>
      <Block title="How it works"><ProcessList text={s.process} /></Block>
      {industries.length > 0 && <Block title="Industries we do this for" tone="soft"><IndustryGrid items={industries} /></Block>}
      {faq.length > 0 && <Block title="Questions about this service" tone="soft"><div className="narrow"><FaqList items={faq} /></div></Block>}
      <Block title="Related services"><ServiceCards items={related} /></Block>
      <CtaBand data={d} service={s.title} />
    </>
  );
}
