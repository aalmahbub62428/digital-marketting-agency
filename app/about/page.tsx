import Link from "next/link";
import { getContent, pageMetadata, pageOf, sectionOf } from "@/lib/content";
import PageHero from "@/components/PageHero";
import CtaBand from "@/components/CtaBand";
import { Prose } from "@/components/Detail";
import { Stats } from "@/components/SectionsA";
import { Duties, Steps } from "@/components/SectionsB";
import { Features, Team, Testimonials } from "@/components/SectionsC";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "about"); }

export default async function Page() {
  const d = await getContent();
  const p = pageOf(d, "about");
  const m = (k: string) => sectionOf(d, k);
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}>
        <Link className="btn yellow" href="/contact">Work with us</Link>
      </PageHero>
      <section className="block split">
        <div><div className="heading"><h2>Our story</h2></div><Prose text={d.settings.about_story} /></div>
        <aside className="side mission"><h3>Our mission</h3><p>{d.settings.about_mission}</p></aside>
      </section>
      <Stats data={d} meta={m("stats")} />
      <Features data={d} meta={m("features")} />
      <Steps data={d} meta={m("steps")} />
      <Duties data={d} meta={m("duties")} />
      <Team data={d} meta={m("team")} />
      <Testimonials data={d} meta={m("testimonials")} />
      <CtaBand data={d} />
    </>
  );
}
