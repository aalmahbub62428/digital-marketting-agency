"use client";
import type { ComponentType } from "react";
import type { Content, SectionMeta } from "@/lib/types";
import ContactForm from "./ContactForm";
import { Logos, Stats, Problems, Services } from "./SectionsA";
import { Cases, Steps, Planner, Duties } from "./SectionsB";
import { Features, Team, Testimonials, Posts, Faqs } from "./SectionsC";
import { Industries, Pricing } from "./SectionsD";

export type SectionProps = { data: Content; meta: SectionMeta };
const registry: Record<string, ComponentType<SectionProps>> = {
  logos: Logos, stats: Stats, problems: Problems, services: Services, industries: Industries, cases: Cases, steps: Steps,
  pricing: Pricing, channels: Planner, duties: Duties, features: Features, team: Team, testimonials: Testimonials,
  posts: Posts, faqs: Faqs, contact: ContactForm,
};

/** The home page body. Order and visibility come from the admin panel. Team and duties live on the About page. */
export default function HomeSections({ data, skip = ["duties", "team"] }: { data: Content; skip?: string[] }) {
  return (
    <>
      {data.sections.filter((m) => !skip.includes(m.key)).map((m) => {
        const C = registry[m.key];
        return C ? <C key={m.key} data={data} meta={m} /> : null;
      })}
    </>
  );
}
