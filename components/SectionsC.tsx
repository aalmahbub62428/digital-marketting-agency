"use client";
import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import type { SectionProps } from "./Home";
import type { Faq, Post, Testimonial } from "@/lib/types";
import { media, tones } from "@/lib/utils";
import { Arrow, Heading } from "./ui";
import { Item, Stagger } from "./Motion";

export function Features({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block soft">
      <Heading meta={meta} />
      <div className="bento">
        {data.features.map((f, i) => (
          <motion.article key={f.id} className={`tile t${i % 6} tone-${tones[i % 4]}`} whileHover={{ rotate: i % 2 ? 1.2 : -1.2, scale: 1.02 }}
            initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ type: "spring", delay: (i % 3) * 0.08 }}>
            <h3>{f.title}</h3><p>{f.detail}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Team({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} />
      <Stagger className="team">
        {data.team.map((m, i) => {
          const inner = <>
            <div className={`face tone-${tones[i % 4]}`}>{m.image ? <img src={media(m.image)} alt={m.name} /> : <span aria-hidden="true">{m.name.charAt(0)}</span>}</div>
            <h3>{m.name}</h3><p>{m.role}</p>
          </>;
          return <Item key={m.id}><motion.div whileHover={{ y: -10 }} className="member">{m.profile_url && /^https?:\/\//i.test(m.profile_url) ? <a href={m.profile_url} target="_blank" rel="noreferrer">{inner}</a> : inner}</motion.div></Item>;
        })}
      </Stagger>
    </section>
  );
}

const Review = ({ t }: { t: Testimonial }) => (
  <figure className="review lift">
    <div className="stars" aria-label={`${t.rating} out of 5`}>{"★".repeat(Math.max(0, Math.min(5, Math.round(t.rating))))}</div>
    <blockquote>{t.quote}</blockquote>
    <figcaption>{t.image && <img src={media(t.image)} alt="" />}<span><b>{t.name}</b>{t.company}</span></figcaption>
  </figure>
);

export function Testimonials({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block dark reviews">
      <Heading meta={meta} center />
      <div className="marquee"><div className="track slow">
        {[0, 1, 2, 3].map((n) => <div className="set" key={n} aria-hidden={n > 0 || undefined}>{data.testimonials.map((t) => <Review key={t.id} t={t} />)}</div>)}
      </div></div>
    </section>
  );
}

export function PostCard({ p, i }: { p: Post; i: number }) {
  return (
    <Link href={`/blog/${p.slug}`} className="article lift">
      <div className={`cover tone-${tones[(i + 1) % 4]}`}>{p.image ? <img src={media(p.image)} alt="" /> : <span aria-hidden="true">{p.category}</span>}</div>
      <small>{p.category}{p.published ? ` · ${p.published}` : ""}</small><h3>{p.title}</h3><p>{p.excerpt}</p>
      <span className="more">Read article <Arrow /></span>
    </Link>
  );
}

export function PostGrid({ items }: { items: Post[] }) {
  return <Stagger className="posts">{items.map((p, i) => <Item key={p.id}><PostCard p={p} i={i} /></Item>)}</Stagger>;
}

export function Posts({ data, meta }: SectionProps) {
  return (
    <section id={meta.key} className="block">
      <Heading meta={meta} />
      <PostGrid items={data.posts.slice(0, 3)} />
      <p className="viewall"><Link className="btn" href="/blog">All articles <Arrow /></Link></p>
    </section>
  );
}

/** Accordion used on the home page, service pages, pricing and FAQ pages. */
export function FaqList({ items }: { items: { id: number | string; question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | string | null>(items[0]?.id ?? null);
  return (
    <div>
      {items.map((f) => {
        const on = open === f.id;
        return (
          <div key={f.id} className={`faq${on ? " on" : ""}`}>
            <button aria-expanded={on} onClick={() => setOpen(on ? null : f.id)}>{f.question}<motion.i animate={{ rotate: on ? 45 : 0 }}>+</motion.i></button>
            <AnimatePresence initial={false}>
              {on && <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}><p>{f.answer}</p></motion.div>}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function Faqs({ data, meta }: SectionProps) {
  const items = data.faqs.filter((f: Faq) => f.topic !== "Pricing").slice(0, 6);
  return (
    <section id={meta.key} className="block soft faqs">
      <Heading meta={meta} />
      <div>
        <FaqList items={items} />
        <p className="viewall"><Link className="btn" href="/faq">More questions <Arrow /></Link></p>
      </div>
    </section>
  );
}
