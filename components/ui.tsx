"use client";
import { motion } from "motion/react";
import type { SectionMeta } from "@/lib/types";

export function Heading({ meta, center }: { meta: SectionMeta; center?: boolean }) {
  return (
    <div className={`heading${center ? " center" : ""}`}>
      <motion.h2 initial="hide" whileInView="show" viewport={{ once: true }} transition={{ staggerChildren: 0.045 }}>
        {meta.title.split(" ").map((w, i) => (
          <span key={i}><span className="mask">
            <motion.span variants={{ hide: { y: "110%" }, show: { y: 0 } }} transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}>{w}</motion.span>
          </span>{" "}</span>
        ))}
      </motion.h2>
      {meta.subtitle && <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.25, duration: 0.5 }}>{meta.subtitle}</motion.p>}
    </div>
  );
}

const paths: Record<string, string> = {
  strategy: "M12 3a9 9 0 1 0 9 9M12 8a4 4 0 1 0 4 4M12 12l8-8M16 4h4v4",
  content: "M4 5h16v14H4zM8 11a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM4 17l5-4 4 3 3-2 4 3",
  community: "M4 5h12v9H9l-5 4zM16 9h4v10l-4-3h-5v-2",
  ads: "M4 10v4h4l9 5V5l-9 5zM20 9v6M8 14l1 6h3",
  influencer: "M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c1-5 4-7 8-7s7 2 8 7M19 3v4M17 5h4",
  report: "M4 20V4M4 20h16M8 16v-5M13 16V7M18 16v-8",
  video: "M3 6h13v12H3zM16 10l5-3v10l-5-3z",
  search: "M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM16 16l5 5",
  web: "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01M8 14l-2 2 2 2M16 14l2 2-2 2",
  mail: "M3 6h18v12H3zM3 7l9 7 9-7",
  design: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5M3 17l9 5 9-5",
  target: "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01",
};
export const Icon = ({ name }: { name: string }) => (
  <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name] ?? paths.strategy} /></svg>
);
export const Heart = () => <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M12 21S3 15 3 8.8C3 5.9 5.2 4 7.7 4c1.8 0 3.4 1 4.3 2.6C12.900 5 14.500 4 16.300 4 18.800 4 21 5.9 21 8.8 21 15 12 21 12 21z" /></svg>;
export const Arrow = () => <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
export const Check = () => <svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7" /></svg>;
