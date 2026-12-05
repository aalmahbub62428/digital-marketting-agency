"use client";
import type { ReactNode } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";

type Crumb = { label: string; href?: string };

/** Top banner used by every inner page. Same blue stage and blobs as the home hero. */
export default function PageHero({ eyebrow, title, subtitle, crumbs, children }: { eyebrow?: string; title: string; subtitle?: string; crumbs?: Crumb[]; children?: ReactNode }) {
  const { scrollY } = useScroll();
  const a = useTransform(scrollY, [0, 500], [0, 90]);
  const b = useTransform(scrollY, [0, 500], [0, -60]);
  return (
    <section className="phero">
      <motion.div className="blob a" style={{ y: a }} /><motion.div className="blob b" style={{ y: b }} />
      <div className="pcopy">
        {crumbs && crumbs.length > 0 && (
          <nav className="crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => <span key={i}>{c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}{i < crumbs.length - 1 && <i>/</i>}</span>)}
          </nav>
        )}
        {eyebrow && <motion.small className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>{eyebrow}</motion.small>}
        <h1>
          {title.split(" ").map((w, n) => (
            <span key={n}><span className="mask"><span className="rise" style={{ animationDelay: `${n * 0.06}s` }}>{w}</span></span>{" "}</span>
          ))}
        </h1>
        {subtitle && <motion.p className="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>{subtitle}</motion.p>}
        {children && <motion.div className="actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.6 }}>{children}</motion.div>}
      </div>
    </section>
  );
}
