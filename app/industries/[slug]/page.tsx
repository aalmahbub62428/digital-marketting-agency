import Link from "next/link";
import { notFound } from "next/navigation";
import { getContent } from "@/lib/content";
import { csv } from "@/lib/utils";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Block, BenefitGrid, Prose, Sidebar } from "@/components/Detail";
import { IndustryGrid, ServiceCards } from "@/components/SectionsD";
import { CaseGrid } from "@/components/SectionsB";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const x = d.industries.find((i) => i.slug === slug);
  return x ? { title: `${x.title} marketing | ${d.settings.brand_name}`, description: x.summary } : {};
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const d = await getContent();
  const x = d.industries.find((i) => i.slug === slug);
  if (!x) notFound();
  const services = csv(x.service_slugs).map((sl) => d.services.find((s) => s.slug === sl)).filter((s): s is NonNullable<typeof s> => !!s);
  const cases = d.cases.filter((c) => c.industry.toLowerCase().includes(x.title.toLowerCase().split(/[ ,]/)[0])).slice(0, 2);
  const others = d.industries.filter((i) => i.slug !== x.slug).slice(0, 3);
  return (
    <>
      <PageHero eyebrow="Industry playbook" title={`${x.title} marketing`} subtitle={x.summary} crumbs={[{ label: "Home", href: "/" }, { label: "Industries", href: "/industries" }, { label: x.title }]}>
        <Link className="btn yellow" href={`/contact?service=${encodeURIComponent(x.title)}`}>Get a plan for {x.title.toLowerCase()}</Link>
      </PageHero>
      <section className="block split">
        <div><Prose text={x.overview} /></div>
        <Sidebar title="Our playbook" text={x.playbook} cta="Talk to a strategist" href={`/contact?service=${encodeURIComponent(x.title)}`} />
      </section>
      <Block title="What makes it hard" tone="soft"><BenefitGrid text={x.challenges} /></Block>
      {services.length > 0 && <Block title="Services we use"><ServiceCards items={services} /></Block>}
      {cases.length > 0 && <Block title="Related work" tone="soft"><CaseGrid items={cases} /></Block>}
      <Block title="Other industries"><IndustryGrid items={others} /></Block>
      <CtaBand data={d} />
    </>
  );
}
