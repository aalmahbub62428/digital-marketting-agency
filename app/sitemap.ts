import type { MetadataRoute } from "next";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
  const d = await getContent();
  const fixed = ["", "/services", "/industries", "/pricing", "/case-studies", "/about", "/blog", "/contact", "/faq"];
  return [
    ...fixed.map((p) => ({ url: `${base}${p}` })),
    ...d.services.map((x) => ({ url: `${base}/services/${x.slug}` })),
    ...d.industries.map((x) => ({ url: `${base}/industries/${x.slug}` })),
    ...d.cases.map((x) => ({ url: `${base}/case-studies/${x.slug}` })),
    ...d.posts.map((x) => ({ url: `${base}/blog/${x.slug}` })),
  ];
}
