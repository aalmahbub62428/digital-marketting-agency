"use client";
import { motion } from "motion/react";

/** Soft page-to-page transition. A template remounts on every navigation. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}>{children}</motion.div>;
}
