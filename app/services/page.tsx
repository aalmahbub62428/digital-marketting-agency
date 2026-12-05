import Link from "next/link";
import { getContent, pageMetadata, pageOf, sectionOf } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Services } from "@/components/SectionsA";
import { Steps } from "@/components/SectionsB";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "services"); }

export default async function Page() {
  const d = await getContent();
  const p = pageOf(d, "services");
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}>
        <Link className="btn yellow" href="/contact">{d.settings.hero_cta}</Link>
        <Link className="btn outline" href="/pricing">See pricing</Link>
      </PageHero>
      <Services data={d} meta={{ key: "services", title: "All services", subtitle: "Pick a service to see what is included, how we work and what it costs." }} />
      <Steps data={d} meta={sectionOf(d, "steps")} />
      <CtaBand data={d} />
    </>
  );
}
