"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { paras, pairs, lines } from "@/lib/utils";
import { Arrow, Check } from "./ui";
import { Item, Reveal, Stagger } from "./Motion";

/** Section wrapper with a small title, used on every detail page. */
export function Block({ title, sub, tone = "", children, id }: { title?: string; sub?: string; tone?: "" | "soft" | "dark" | "blue"; children: React.ReactNode; id?: string }) {
  return (
    <section id={id} className={`block ${tone}`}>
      {title && <Reveal className="heading"><h2>{title}</h2>{sub && <p>{sub}</p>}</Reveal>}
      {children}
    </section>
  );
}

export function Prose({ text }: { text: string }) {
  return <div className="prose">{paras(text).map((p, i) => p.startsWith("## ") ? <Reveal key={i}><h3>{p.slice(3)}</h3></Reveal> : <Reveal key={i}><p>{p}</p></Reveal>)}</div>;
}

/** Blog body: paragraphs, and lines starting with "## " become sub headings. */
export function Article({ text }: { text: string }) {
  return <div className="prose article-body">{paras(text).map((p, i) => p.startsWith("## ") ? <h3 key={i}>{p.slice(3)}</h3> : <p key={i}>{p}</p>)}</div>;
}

export function BenefitGrid({ text }: { text: string }) {
  return (
    <Stagger className="benefits">
      {pairs(text).map(([t, d], i) => (
        <Item key={t}><article className="benefit lift"><b>{String(i + 1).padStart(2, "0")}</b><h3>{t}</h3><p>{d}</p></article></Item>
      ))}
    </Stagger>
  );
}

export function ProcessList({ text }: { text: string }) {
  return (
    <ol className="process">
      {pairs(text).map(([t, d], i) => (
        <motion.li key={t} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ delay: i * 0.08, type: "spring", stiffness: 120, damping: 18 }}>
          <b>{i + 1}</b><h3>{t}</h3><p>{d}</p>
        </motion.li>
      ))}
    </ol>
  );
}

export function CheckList({ text }: { text: string }) {
  return <ul className="checks">{lines(text).map((l) => <li key={l}><Check />{l}</li>)}</ul>;
}

export function Sidebar({ title, text, price, cta, href }: { title: string; text: string; price?: string; cta: string; href: string }) {
  return (
    <aside className="side">
      <h3>{title}</h3>
      <CheckList text={text} />
      {price && <p className="from">{price}</p>}
      <Link className="btn" href={href}>{cta} <Arrow /></Link>
    </aside>
  );
}

export function ResultList({ text }: { text: string }) {
  return (
    <Stagger className="results">
      {pairs(text).map(([v, l]) => <Item key={v + l}><div className="resultbox"><strong>{v}</strong><span>{l}</span></div></Item>)}
    </Stagger>
  );
}
