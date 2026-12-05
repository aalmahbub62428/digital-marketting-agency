"use client";
import Link from "next/link";
import { motion } from "motion/react";
import type { Content } from "@/lib/types";
import { Arrow } from "./ui";

export default function CtaBand({ data, service }: { data: Content; service?: string }) {
  const s = data.settings;
  return (
    <section className="cta-band">
      <motion.div className="cta-inner" initial={{ opacity: 0, scale: 0.94, y: 30 }} whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 110, damping: 18 }}>
        <div className="blob a" /><div className="blob b" />
        <h2>{s.cta_title}</h2>
        <p>{s.cta_text}</p>
        <Link className="btn yellow big" href={service ? `/contact?service=${encodeURIComponent(service)}` : "/contact"}>{s.cta_button} <Arrow /></Link>
      </motion.div>
    </section>
  );
}
