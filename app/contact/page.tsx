import { getContent, pageMetadata, pageOf, sectionOf } from "@/lib/content";
import { safeHref } from "@/lib/utils";
import PageHero from "@/components/PageHero";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";
export async function generateMetadata() { return pageMetadata(await getContent(), "contact"); }

export default async function Page({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const d = await getContent();
  const { service } = await searchParams;
  const p = pageOf(d, "contact");
  const s = d.settings;
  const aside = (
    <ul className="reach">
      <li><small>Email</small><a href={`mailto:${s.contact_email}`}>{s.contact_email}</a></li>
      <li><small>Phone</small><a href={`tel:${s.contact_phone.replace(/\s/g, "")}`}>{s.contact_phone}</a></li>
      <li><small>Address</small><span>{s.contact_address}</span></li>
      {s.contact_hours && <li><small>Hours</small><span>{s.contact_hours}</span></li>}
      <li className="soc">{d.socials.map((x) => <a key={x.id} href={safeHref(x.url)} target="_blank" rel="noreferrer">{x.name}</a>)}</li>
    </ul>
  );
  return (
    <>
      <PageHero eyebrow={p.eyebrow} title={p.title} subtitle={p.subtitle} crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
      <ContactForm data={d} meta={{ ...sectionOf(d, "contact") }} initial={service?.slice(0, 120)} aside={aside} />
    </>
  );
}
