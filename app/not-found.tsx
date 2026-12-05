import Link from "next/link";
import PageHero from "@/components/PageHero";

export default function NotFound() {
  return (
    <PageHero eyebrow="404" title="This page took a day off" subtitle="The link may be old or mistyped. Try one of these.">
      <Link className="btn yellow" href="/">Back home</Link>
      <Link className="btn outline" href="/services">See services</Link>
    </PageHero>
  );
}
