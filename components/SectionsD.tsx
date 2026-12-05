"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { SectionProps } from "./Home";
import type { Content, Industry, Plan, Service } from "@/lib/types";
import { lines, media } from "@/lib/utils";
import { Arrow, Check, Heading, Icon } from "./ui";
import { Item, Stagger } from "./Motion";

export function IndustryGrid({ items }: { items: Industry[] }) {
  return (
    <Stagger className="industries">
      {items.map((x) => (
        <Item key={x.id}>
          <Link href={`/industries/${x.slug}`} className="industry lift">
            {x.image ? <img src={media(x.image)} alt="" /> : <div className="ico"><Icon name={x.icon} /></div>}
            <h3>{x.title}</h3><p>{x.summary}</p>
            <span className="more">See the playbook <Arrow /></span>
          </Link>
        </Item>
      ))}
    </Stagger>
  );
}

export function Industries({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block soft">
      <Heading meta={meta} />
      <IndustryGrid items={data.industries.slice(0, 8)} />
      <p className="viewall"><Link className="btn" href="/industries">All industries <Arrow /></Link></p>
    </section>
  );
}

export function ServiceCards({ items }: { items: Service[] }) {
  return (
    <Stagger className="services">
      {items.map((s) => (
        <Item key={s.id}>
          <Link href={`/services/${s.slug}`} className="service lift"
            onPointerMove={(e) => { const r = e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`); e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`); }}>
            <div className="ico"><Icon name={s.icon} /></div>
            <h3>{s.title}</h3><p>{s.tagline || s.summary}</p>
            <span className="more">Learn more <Arrow /></span>
          </Link>
        </Item>
      ))}
    </Stagger>
  );
}

function PlanCard({ p }: { p: Plan }) {
  const hot = p.highlight === "Yes";
  return (
    <motion.article className={`plan${hot ? " hot" : ""}`} whileHover={{ y: -10 }} transition={{ type: "spring", stiffness: 260, damping: 20 }}>
      {p.badge && <span className="badge">{p.badge}</span>}
      <h3>{p.name}</h3>
      <p className="tag">{p.tagline}</p>
      <p className="price"><strong>{p.price}</strong><small>{p.period}</small></p>
      <ul>{lines(p.features).map((f) => <li key={f}><Check />{f}</li>)}</ul>
      <Link className={`btn${hot ? " yellow" : ""}`} href={`/contact?service=${encodeURIComponent(`${p.grp}: ${p.name}`)}`}>{p.cta || "Get started"} <Arrow /></Link>
    </motion.article>
  );
}

/** Tabs by plan group, with the cards below. */
export function PricingTable({ data }: { data: Content }) {
  const groups = Array.from(new Set(data.plans.map((p) => p.grp)));
  const [g, setG] = useState(groups[0] ?? "");
  const list = data.plans.filter((p) => p.grp === g);
  return (
    <>
      <div className="filters center">
        {groups.map((x) => (
          <button key={x} aria-pressed={x === g} onClick={() => setG(x)}>{x === g && <motion.span layoutId="planpick" className="pick" />}<span>{x}</span></button>
        ))}
      </div>
      <motion.div key={g} className="plans" initial="hide" animate="show" transition={{ staggerChildren: 0.1 }}>
        {list.map((p) => <motion.div key={p.id} variants={{ hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0 } }} transition={{ type: "spring", stiffness: 130, damping: 18 }}><PlanCard p={p} /></motion.div>)}
      </motion.div>
      {data.settings.pricing_note && <p className="note">{data.settings.pricing_note}</p>}
    </>
  );
}

export function Pricing({ data, meta }: SectionProps) {
  if (!data.plans.length) return null;
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} center />
      <PricingTable data={data} />
      <p className="viewall"><Link className="btn" href="/pricing">Full pricing details <Arrow /></Link></p>
    </section>
  );
}
