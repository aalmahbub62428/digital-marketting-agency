import { cache } from "react";
import type { Metadata } from "next";
import fallback from "./fallback.json";
import type { Content, PageMeta, SectionMeta } from "./types";

/** One fetch per request, shared by the layout and the page. */
export const getContent = cache(async (): Promise<Content> => {
  try {
    const res = await fetch(`${process.env.BACKEND_URL}/api/home.php`, { cache: "no-store", signal: AbortSignal.timeout(6000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return (await res.json()) as Content;
  } catch (err) {
    console.error("Backend unreachable, showing bundled sample content:", err);
    return fallback as unknown as Content;
  }
});

export const pageOf = (d: Content, slug: string): PageMeta =>
  d.pages.find((p) => p.slug === slug) ?? { id: 0, slug, eyebrow: "", title: slug, subtitle: "", seo_title: slug, seo_description: "" };

export const sectionOf = (d: Content, key: string): SectionMeta =>
  d.sections.find((s) => s.key === key) ?? { key, title: "", subtitle: "" };

export const pageMetadata = (d: Content, slug: string): Metadata => {
  const p = pageOf(d, slug);
  return { title: { absolute: p.seo_title || `${p.title} | ${d.settings.brand_name}` }, description: p.seo_description || p.subtitle };
};
