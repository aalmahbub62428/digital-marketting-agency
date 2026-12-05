"use client";
import type { ReactNode } from "react";
import { motion } from "motion/react";

const ease = [0.2, 0.8, 0.2, 1] as const;

/** Fade and rise when scrolled into view. */
export function Reveal({ children, delay = 0, className, y = 28 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.65, delay, ease }}>
      {children}
    </motion.div>
  );
}

/** Children appear one after another with a spring. Use with <Item>. */
export function Stagger({ children, className, gap = 0.08 }: { children: ReactNode; className?: string; gap?: number }) {
  return (
    <motion.div className={className} initial="hide" whileInView="show" viewport={{ once: true, margin: "-60px" }} transition={{ staggerChildren: gap }}>
      {children}
    </motion.div>
  );
}

export function Item({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div className={className} variants={{ hide: { opacity: 0, y: 36, scale: 0.96 }, show: { opacity: 1, y: 0, scale: 1 } }} transition={{ type: "spring", stiffness: 140, damping: 18 }}>
      {children}
    </motion.div>
  );
}
