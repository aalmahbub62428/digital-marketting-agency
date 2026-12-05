"use client";
import Link from "next/link";
import { motion } from "motion/react";
import type { Content } from "@/lib/types";
import { safeHref } from "@/lib/utils";

export default function Footer({ data }: { data: Content }) {
  const s = data.settings;
  return (
    <footer className="footer">
      <div className="cols">
        <div><p className="pitch">{s.footer_text}</p><Link className="btn yellow" href="/contact">{s.footer_cta}</Link></div>
        <nav aria-label="Company"><h4>Company</h4>{data.nav_links.map((l) => <Link key={l.id} href={safeHref(l.href)}>{l.label}</Link>)}<Link href="/faq">FAQ</Link><Link href="/contact">Contact</Link></nav>
        <nav aria-label="Services"><h4>Services</h4>{data.services.slice(0, 7).map((l) => <Link key={l.id} href={`/services/${l.slug}`}>{l.title}</Link>)}<Link href="/services">All services</Link></nav>
        <nav aria-label="Social"><h4>Follow</h4>{data.socials.map((l) => <a key={l.id} href={safeHref(l.url)} target="_blank" rel="noreferrer">{l.name}</a>)}</nav>
        <address><h4>Talk to us</h4><a href={`mailto:${s.contact_email}`}>{s.contact_email}</a><span>{s.contact_phone}</span><span>{s.contact_address}</span>{s.contact_hours && <span>{s.contact_hours}</span>}</address>
      </div>
      <motion.div className="wordmark" initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.05 }} aria-hidden="true" style={{ fontSize: `${Math.min(24, 150 / Math.max(4, s.brand_name.length))}vw` }}>
        {Array.from(s.brand_name).map((c, i) => <motion.span key={i} variants={{ hide: { y: "100%" }, show: { y: 0 } }} transition={{ type: "spring" }}>{c === " " ? "\u00a0" : c}</motion.span>)}
      </motion.div>
      <p className="legal">© {new Date().getFullYear()} {s.brand_name}</p>
    </footer>
  );
}
